import { describe, expect, it } from "vitest";
import { messageStatusInput, orderStatusInput, summarizeFeedback, type FeedbackRow } from "@/lib/admin";

const row = (over: Partial<FeedbackRow>): FeedbackRow => ({
  program_id: "self",
  clarity: 4, usefulness: 4, facilitator: 5, safety: 5, recommend: 4,
  outcome_before: 2, outcome_after: 4,
  unmet_distress: false, helped: null, improve: null,
  created_at: "2026-12-01T10:00:00Z",
  ...over,
});

describe("feedback summary", () => {
  it("groups by program with averages rounded to one decimal", () => {
    const summary = summarizeFeedback([
      row({ clarity: 5 }), row({ clarity: 4 }), row({ clarity: 4, unmet_distress: true }),
      row({ program_id: "marriage", outcome_before: 1, outcome_after: 3 }),
    ]);
    const [self, marriage] = [summary[0]!, summary[1]!];
    expect(self.programId).toBe("self");
    expect(self.responses).toBe(3);
    expect(self.averages.clarity).toBe(4.3);
    expect(self.unmetDistress).toBe(1);
    expect(marriage).toMatchObject({ programId: "marriage", responses: 1, outcomeBefore: 1, outcomeAfter: 3 });
  });

  it("keeps only rows with comments, newest first, up to the limit", () => {
    const s = summarizeFeedback([
      row({ helped: "  " }),
      row({ helped: "old", created_at: "2026-11-01T00:00:00Z" }),
      row({ improve: "new", created_at: "2026-12-10T00:00:00Z" }),
      row({ helped: "mid", created_at: "2026-11-20T00:00:00Z" }),
    ], 2)[0]!;
    expect(s.comments.map((c) => c.helped ?? c.improve)).toEqual(["new", "mid"]);
  });
});

describe("admin status updates", () => {
  const id = "5f0c6a1e-3f7b-4a7e-9b1a-2c3d4e5f6a7b";
  it("accept only known statuses and real ids", () => {
    expect(messageStatusInput.safeParse({ id, status: "answered" }).success).toBe(true);
    expect(messageStatusInput.safeParse({ id, status: "deleted" }).success).toBe(false);
    expect(orderStatusInput.safeParse({ id, status: "sent" }).success).toBe(true);
    expect(orderStatusInput.safeParse({ id: "1; drop table", status: "paid" }).success).toBe(false);
  });
});
