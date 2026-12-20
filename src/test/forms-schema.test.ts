import { afterEach, describe, expect, it } from "vitest";
import { books } from "@/data/books";
import { programs } from "@/data/programs";
import { bookPrices, orderableFormats } from "@/data/store";
import { bookingSchema, contactSchema, feedbackSchema, interestSchema, orderSchema } from "@/lib/forms.schema";

const booking = { programId: "self", fullName: "سارة أحمد", email: "sara@example.com", role: "طالب", adult: true, consent: true };

describe("guidance programs", () => {
  it("offers one program per book without inventing a lifespan cohort date", () => {
    expect(programs.map((p) => p.id)).toEqual(books.map((b) => b.id));
    for (const p of programs.filter((p) => p.id !== "lifespan")) expect(p.cohortStart).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(programs.find((p) => p.id === "lifespan")?.cohortStart).toBe("");
  });
});

describe("booking rules", () => {
  it("does not accept a booking for the unscheduled lifespan program", () => {
    expect(bookingSchema.safeParse({ ...booking, programId: "lifespan" }).success).toBe(false);
  });
  it("accepts a complete booking, with phone and notes optional", () => {
    expect(bookingSchema.safeParse(booking).success).toBe(true);
  });
  it("rejects a booking without consent", () => {
    expect(bookingSchema.safeParse({ ...booking, consent: false }).success).toBe(false);
  });
  it("rejects a booking without confirming the booker is an adult", () => {
    expect(bookingSchema.safeParse({ ...booking, adult: false }).success).toBe(false);
    const { adult: _, ...noAge } = booking;
    expect(bookingSchema.safeParse(noAge).success).toBe(false);
  });
  it("rejects an unknown program and a bad email", () => {
    expect(bookingSchema.safeParse({ ...booking, programId: "nope" }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...booking, email: "sara@" }).success).toBe(false);
  });
});

describe("interest rules", () => {
  it("needs an email, a topic, a role, an adult confirmation and consent", () => {
    const ok = { email: "a@b.co", topic: "all", role: "خريج", adult: true, consent: true };
    expect(interestSchema.safeParse(ok).success).toBe(true);
    expect(interestSchema.safeParse({ ...ok, topic: "" }).success).toBe(false);
    expect(interestSchema.safeParse({ ...ok, consent: false }).success).toBe(false);
    expect(interestSchema.safeParse({ ...ok, adult: false }).success).toBe(false);
  });
});

describe("book order rules", () => {
  const digital = { bookId: "self", format: "digital", quantity: 1, fullName: "سارة أحمد", email: "sara@example.com", adult: true, consent: true };
  const print = { ...digital, format: "print", quantity: 2, phone: "01000000000", governorate: "الجيزة", city: "الدقي", address: "١٢ شارع التحرير، الدور الثالث" };

  afterEach(() => {
    bookPrices.self = { digital: null, print: null };
    bookPrices.lifespan = { digital: null, print: null };
  });

  it("ships with no prices, so nothing can be ordered until the owner sets one", () => {
    for (const b of books) expect(orderableFormats(b.id)).toEqual([]);
    expect(orderSchema.safeParse(digital).success).toBe(false);
  });
  it("accepts a priced digital order and refuses more than one digital copy", () => {
    bookPrices.self.digital = 100;
    expect(orderSchema.safeParse(digital).success).toBe(true);
    expect(orderSchema.safeParse({ ...digital, quantity: 2 }).success).toBe(false);
    expect(orderSchema.safeParse({ ...digital, format: "print" }).success).toBe(false);
  });
  it("needs a phone and a full Egyptian address for printed copies", () => {
    bookPrices.self.print = 150;
    expect(orderSchema.safeParse(print).success).toBe(true);
    expect(orderSchema.safeParse({ ...print, phone: "" }).success).toBe(false);
    expect(orderSchema.safeParse({ ...print, governorate: "باريس" }).success).toBe(false);
    expect(orderSchema.safeParse({ ...print, address: "" }).success).toBe(false);
    expect(orderSchema.safeParse({ ...print, quantity: 11 }).success).toBe(false);
  });
  it("never sells the unpublished lifespan book, even with a price", () => {
    bookPrices.lifespan.digital = 100;
    expect(orderSchema.safeParse({ ...digital, bookId: "lifespan" }).success).toBe(false);
  });
  it("requires an adult buyer and consent", () => {
    bookPrices.self.digital = 100;
    expect(orderSchema.safeParse({ ...digital, adult: false }).success).toBe(false);
    expect(orderSchema.safeParse({ ...digital, consent: false }).success).toBe(false);
  });
});

describe("post-program feedback rules", () => {
  const full = {
    programId: "self",
    clarity: 4, usefulness: 5, facilitator: 4, safety: 5, recommend: 5,
    outcomeBefore: 2, outcomeAfter: 4,
    distress: "no",
    consent: true,
  };

  it("accepts a complete anonymous answer and asks for no name or email", () => {
    const parsed = feedbackSchema.safeParse(full);
    expect(parsed.success).toBe(true);
    expect(Object.keys(feedbackSchema.shape)).not.toEqual(expect.arrayContaining(["email"]));
    expect(Object.keys(feedbackSchema.shape)).not.toContain("fullName");
  });
  it("needs every rating within 1-5, the distress answer and consent", () => {
    expect(feedbackSchema.safeParse({ ...full, clarity: 0 }).success).toBe(false);
    expect(feedbackSchema.safeParse({ ...full, outcomeAfter: 6 }).success).toBe(false);
    const { distress: _, ...noDistress } = full;
    expect(feedbackSchema.safeParse(noDistress).success).toBe(false);
    expect(feedbackSchema.safeParse({ ...full, consent: false }).success).toBe(false);
  });
  it("only surveys programs that have run", () => {
    expect(feedbackSchema.safeParse({ ...full, programId: "lifespan" }).success).toBe(false);
  });
  it("gives every program an outcome to rate before and after", () => {
    for (const p of programs) expect(p.outcome.length).toBeGreaterThan(5);
  });
});

describe("contact and complaint rules", () => {
  const full = {
    kind: "complaint",
    name: "سارة",
    email: "s@example.com",
    reference: "",
    message: "لم يصلني رد على حجزي منذ أسبوع.",
    adult: true,
    consent: true,
  };

  it("accepts a complete message and drops an empty reference", () => {
    const r = contactSchema.safeParse(full);
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.reference).toBeUndefined();
  });

  it("rejects an unknown message kind", () => {
    expect(contactSchema.safeParse({ ...full, kind: "other" }).success).toBe(false);
  });

  it("needs a real message, an adult and consent", () => {
    expect(contactSchema.safeParse({ ...full, message: "قصير" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...full, adult: false }).success).toBe(false);
    expect(contactSchema.safeParse({ ...full, consent: false }).success).toBe(false);
  });
});
