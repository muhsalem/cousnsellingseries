import { describe, expect, it } from "vitest";
import { books } from "@/data/books";
import { programs } from "@/data/programs";
import { bookingSchema, interestSchema } from "@/lib/forms.schema";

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
