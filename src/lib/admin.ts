import { z } from "zod";
import { AGREEMENT_ITEMS, type AgreementId } from "@/data/feedback";

export const MESSAGE_STATUSES = ["new", "answered", "closed"] as const;
export const ORDER_STATUSES = ["pending", "paid", "sent", "cancelled"] as const;
export type MessageStatus = (typeof MESSAGE_STATUSES)[number];
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const MESSAGE_STATUS_LABELS: Record<MessageStatus, string> = { new: "جديدة", answered: "تم الرد", closed: "مغلقة" };
export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = { pending: "بانتظار الدفع", paid: "مدفوع", sent: "أُرسل", cancelled: "ملغى" };

export const messageStatusInput = z.object({ id: z.string().uuid(), status: z.enum(MESSAGE_STATUSES) });
export const orderStatusInput = z.object({ id: z.string().uuid(), status: z.enum(ORDER_STATUSES) });

export type FeedbackRow = {
  program_id: string;
  outcome_before: number;
  outcome_after: number;
  unmet_distress: boolean;
  helped: string | null;
  improve: string | null;
  created_at: string;
} & Record<AgreementId, number>;

export type ProgramFeedbackSummary = {
  programId: string;
  responses: number;
  averages: Record<AgreementId, number>;
  outcomeBefore: number;
  outcomeAfter: number;
  unmetDistress: number;
  comments: { helped: string | null; improve: string | null; createdAt: string }[];
};

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Groups anonymous survey answers by program: averages (1 decimal), distress count, latest comments. */
export function summarizeFeedback(rows: FeedbackRow[], commentLimit = 5): ProgramFeedbackSummary[] {
  const groups = new Map<string, FeedbackRow[]>();
  for (const row of rows) groups.set(row.program_id, [...(groups.get(row.program_id) ?? []), row]);
  return [...groups.entries()]
    .map(([programId, list]) => {
      const avg = (pick: (r: FeedbackRow) => number) => round1(list.reduce((sum, r) => sum + pick(r), 0) / list.length);
      const averages = Object.fromEntries(AGREEMENT_ITEMS.map((item) => [item.id, avg((r) => r[item.id])])) as Record<AgreementId, number>;
      const comments = list
        .filter((r) => r.helped?.trim() || r.improve?.trim())
        .sort((a, b) => b.created_at.localeCompare(a.created_at))
        .slice(0, commentLimit)
        .map((r) => ({ helped: r.helped, improve: r.improve, createdAt: r.created_at }));
      return {
        programId,
        responses: list.length,
        averages,
        outcomeBefore: avg((r) => r.outcome_before),
        outcomeAfter: avg((r) => r.outcome_after),
        unmetDistress: list.filter((r) => r.unmet_distress).length,
        comments,
      };
    })
    .sort((a, b) => b.responses - a.responses);
}
