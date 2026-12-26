import { createServerFn } from "@tanstack/react-start";
import { ASSISTANT_MODEL, buildSystemPrompt, chatSchema } from "./assistant";

export type AssistantReply =
  | { ok: true; text: string }
  | { ok: false; reason: "unavailable" | "declined" | "busy" | "failed" };

/**
 * Answers one visitor question. Nothing is stored: the conversation lives only in the visitor's
 * browser and is sent here, then to Anthropic, for each answer.
 */
export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => chatSchema.parse(d))
  .handler(async ({ data }): Promise<AssistantReply> => {
    const apiKey = process.env["ANTHROPIC_API_KEY"];
    if (!apiKey) return { ok: false, reason: "unavailable" };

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
