import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { learningContent, learningContentById } from "@/data/learning";
import { progressInputSchema, toProgressRow, type ProgressEntry } from "./progress";

type ProgressRow = {
  content_id: string;
  content_type: "video" | "material";
  progress_percent: number;
  position_seconds: number;
  completed_at: string | null;
  updated_at: string;
};

export type SaveProgressResult = { ok: true } | { ok: false; reason: "unavailable" | "failed" };

// The generated Database type is refreshed with the progress migration. Until
// then, keep the table access behind this narrow, server-only client view.
function progressClient(client: unknown): SupabaseClient {
  return client as SupabaseClient;
}

export const getMyProgress = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<ProgressEntry[]> => {
    // No published content means no progress to read or display yet.
    if (learningContent.length === 0) return [];
    const { data, error } = await progressClient(context.supabase)
      .from("learning_progress")
      .select("content_id, content_type, progress_percent, position_seconds, completed_at, updated_at")
      .order("updated_at", { ascending: false });
    if (error) {
      console.error("learning progress read failed", error.message);
      throw new Error("تعذّر تحميل تقدمك الآن.");
    }
    return (data ?? []).map((value) => {
      const row = value as ProgressRow;
      return {
        contentId: row.content_id,
        contentType: row.content_type,
        progressPercent: row.progress_percent,
        positionSeconds: row.position_seconds,
        completed: row.completed_at !== null,
        updatedAt: row.updated_at,
      };
    });
  });

export const saveMyProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => progressInputSchema.parse(input))
  .handler(async ({ context, data }): Promise<SaveProgressResult> => {
    // Progress can only be recorded for real published catalogue items.
    if (!learningContentById(data.contentId, data.contentType)) return { ok: false, reason: "unavailable" };
    const { error } = await progressClient(context.supabase)
      .from("learning_progress")
      .upsert({ user_id: context.userId, ...toProgressRow(data) }, { onConflict: "user_id,content_type,content_id" });
    if (error) {
      console.error("learning progress save failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });
