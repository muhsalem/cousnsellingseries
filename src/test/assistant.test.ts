import { describe, expect, it } from "vitest";
import { books } from "@/data/books";
import { EMERGENCY } from "@/data/site";
import { MAX_MESSAGE_CHARS, buildKnowledge, buildSystemPrompt, chatSchema, mentionsCrisis, splitLinks, visitorKey } from "@/lib/assistant";

const ok = (messages: { role: "user" | "assistant"; content: string }[]) => chatSchema.safeParse({ messages }).success;

describe("assistant input", () => {
  it("accepts an alternating conversation that ends with the visitor", () => {
    expect(ok([{ role: "user", content: "سؤال" }])).toBe(true);
    expect(ok([{ role: "user", content: "أ" }, { role: "assistant", content: "ب" }, { role: "user", content: "ج" }])).toBe(true);
  });
  it("rejects bad shapes and long messages", () => {
    expect(ok([])).toBe(false);
    expect(ok([{ role: "assistant", content: "ب" }])).toBe(false);
    expect(ok([{ role: "user", content: "أ" }, { role: "user", content: "ب" }])).toBe(false);
    expect(ok([{ role: "user", content: "أ" }, { role: "assistant", content: "ب" }])).toBe(false);
    expect(ok([{ role: "user", content: "x".repeat(MAX_MESSAGE_CHARS + 1) }])).toBe(false);
    expect(ok(Array.from({ length: 13 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: "x" }) as const))).toBe(false);
  });
});

describe("assistant knowledge", () => {
  const k = buildKnowledge();
  it("covers all eight books and the emergency text", () => {
    for (const b of books) expect(k).toContain(b.title);
    expect(k).toContain(EMERGENCY);
  });
  it("does not invent prices or dates", () => {
    expect(k).toContain("لم يُعلن السعر بعد");
    expect(k).toContain("قيد الإعداد، غير متاح للطلب بعد");
    expect(k).toContain("ولا يُفتح له حجز بعد");
  });
  it("is the same on every call, so it can be cached", () => {
    expect(buildSystemPrompt()).toBe(buildSystemPrompt());
  });
});

describe("crisis words", () => {
  it("spots common phrasings and leaves ordinary questions alone", () => {
    expect(mentionsCrisis("أفكر في الانتحار")).toBe(true);
    expect(mentionsCrisis("مش عايز أعيش")).toBe(true);
    expect(mentionsCrisis("I want to kill myself")).toBe(true);
    expect(mentionsCrisis("متى يبدأ برنامج اكتشاف الذات؟")).toBe(false);
  });
});

describe("links in answers", () => {
  it("links known paths only", () => {
    const parts = splitLinks("احجز من /academy، واطلب الكتاب من /library أو /admin.");
    expect(parts.filter((p) => p.href).map((p) => p.href)).toEqual(["/academy", "/library"]);
    expect(parts.map((p) => p.text).join("")).toBe("احجز من /academy، واطلب الكتاب من /library أو /admin.");
  });
  it("does not link a longer path that starts the same", () => {
    expect(splitLinks("/libraryx").some((p) => p.href)).toBe(false);
  });
});

describe("visitor key", () => {
  it("is stable within a day, changes daily, and hides the address", async () => {
    const a = await visitorKey("203.0.113.7", "pepper", "2026-12-27");
    expect(a).toMatch(/^[0-9a-f]{40}$/);
    expect(a).not.toContain("203");
    expect(await visitorKey("203.0.113.7", "pepper", "2026-12-27")).toBe(a);
    expect(await visitorKey("203.0.113.7", "pepper", "2026-12-28")).not.toBe(a);
    expect(await visitorKey("203.0.113.8", "pepper", "2026-12-27")).not.toBe(a);
    expect(await visitorKey("203.0.113.7", "other", "2026-12-27")).not.toBe(a);
  });
});
