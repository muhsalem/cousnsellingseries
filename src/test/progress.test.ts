import { describe, expect, it } from "vitest";
import { progressInputSchema, toProgressRow } from "@/lib/progress";

const base = {
  contentId: "video-1",
  contentType: "video" as const,
  progressPercent: 40,
  positionSeconds: 120,
  completed: false,
};

describe("learning progress", () => {
  it("rejects percentages outside 0–100", () => {
    expect(() => progressInputSchema.parse({ ...base, progressPercent: 101 })).toThrow();
    expect(() => progressInputSchema.parse({ ...base, progressPercent: -1 })).toThrow();
  });

  it("stores a completed item as 100 percent", () => {
    const row = toProgressRow({ ...base, completed: true });
    expect(row.progress_percent).toBe(100);
    expect(row.completed_at).not.toBeNull();
  });

  it("does not mark partial progress as completed", () => {
    const row = toProgressRow(base);
    expect(row.progress_percent).toBe(40);
    expect(row.completed_at).toBeNull();
  });
});
