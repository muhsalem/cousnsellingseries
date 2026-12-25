import { z } from "zod";
import type { LearningContentType } from "@/data/learning";

export const progressInputSchema = z.object({
  contentId: z.string().trim().min(1).max(120),
  contentType: z.enum(["video", "material"]),
  progressPercent: z.number().int().min(0).max(100),
  positionSeconds: z.number().int().min(0).max(86400),
  completed: z.boolean(),
});

export type ProgressInput = z.infer<typeof progressInputSchema>;

export type ProgressEntry = {
  contentId: string;
  contentType: LearningContentType;
  progressPercent: number;
  positionSeconds: number;
  completed: boolean;
  updatedAt: string;
};

export function toProgressRow(input: ProgressInput) {
  const now = new Date().toISOString();
  return {
    content_id: input.contentId,
    content_type: input.contentType,
    progress_percent: input.completed ? 100 : input.progressPercent,
    position_seconds: input.positionSeconds,
    completed_at: input.completed ? now : null,
    updated_at: now,
  };
}
