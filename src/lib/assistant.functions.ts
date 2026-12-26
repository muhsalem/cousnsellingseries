import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { ASSISTANT_MODEL, SITE_DAILY_LIMIT, VISITOR_HOURLY_LIMIT, buildSystemPrompt, chatSchema, visitorKey } from "./assistant";

export type AssistantReply =
  | { ok: true; text: string }
  | { ok: false; reason: "unavailable" | "declined" | "busy" | "failed" | "limit" | "closed" };

type Quota = "ok" | "limit" | "closed" | "unavailable";

/** Counts the question against the visitor's and the site's limits before any AI call. */
async function takeQuota(): Promise<Quota> {
  const pepper = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!pepper) return "unavailable";
  const ip = getRequestHeader("cf-connecting-ip") ?? getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.rpc("take_assistant_quota", {
      p_visitor: await visitorKey(ip, pepper),
      p_visitor_limit: VISITOR_HOURLY_LIMIT,
      p_global_limit: SITE_DAILY_LIMIT,
    });
    if (error) {
      console.error("assistant: quota check failed", error.code);
      return "unavailable";
    }
    return data === "ok" ? "ok" : data === "visitor" ? "limit" : "closed";
  } catch (error) {
    console.error("assistant: quota check failed", error instanceof Error ? error.name : "unknown");
    return "unavailable";
  }
}

/**
 * Answers one visitor question. Nothing is stored: the conversation lives only in the visitor's
 * browser and is sent here, then to Anthropic, for each answer.
 */
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => chatSchema.parse(d))
  .handler(async ({ data }): Promise<AssistantReply> => {
    const apiKey = process.env["ANTHROPIC_API_KEY"];
    if (!apiKey) return { ok: false, reason: "unavailable" };
    // No answer without a counted question: if the limits can't be checked, the AI is not called.
    const quota = await takeQuota();
    if (quota !== "ok") return { ok: false, reason: quota };

    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey, timeout: 60_000, maxRetries: 1 });
    try {
      const response = await client.beta.messages.create({
        model: ASSISTANT_MODEL,
        max_tokens: 2048,
        // Short factual answers: low effort keeps them quick and cheap.
        output_config: { effort: "low" },
        // If a safety classifier declines, the API retries on a suitable model in the same call.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: [{ type: "text", text: buildSystemPrompt(), cache_control: { type: "ephemeral", ttl: "1h" } }],
        messages: data.messages,
      });
      if (response.stop_reason === "refusal") return { ok: false, reason: "declined" };
      const text = response.content
        .flatMap((b) => (b.type === "text" ? [b.text] : []))
        .join("")
        .trim();
      if (!text) return { ok: false, reason: "failed" };
      return { ok: true, text };
    } catch (error) {
      // Log the kind of failure only, never the visitor's words.
      if (error instanceof Anthropic.RateLimitError || (error instanceof Anthropic.APIError && error.status === 529)) {
        return { ok: false, reason: "busy" };
      }
      if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
        console.error("assistant: Anthropic key rejected");
        return { ok: false, reason: "unavailable" };
      }
      if (error instanceof Anthropic.APIError) {
        console.error("assistant: API error", error.status);
        return { ok: false, reason: "failed" };
      }
      console.error("assistant: request failed", error instanceof Error ? error.name : "unknown");
      return { ok: false, reason: "failed" };
    }
  });
