import { createServerFn } from "@tanstack/react-start";
import { programById } from "@/data/programs";
import { bookPrice } from "@/data/store";
import { bookingSchema, contactSchema, feedbackSchema, interestSchema, orderSchema } from "./forms.schema";

export type SubmitResult = { ok: true } | { ok: false; reason: "duplicate" | "failed" };

export const submitInterest = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => interestSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("interest_signups").insert({
      name: data.name ?? null,
      email: data.email.toLowerCase(),
      book: data.topic,
      attendee_role: data.role,
    });
    if (error) {
      console.error("interest signup failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => bookingSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const program = programById(data.programId);
    if (!program) return { ok: false, reason: "failed" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // The cohort date comes from the program itself, never from the visitor.
    const { error } = await supabaseAdmin.from("program_bookings").insert({
      program_id: program.id,
      cohort_start: program.cohortStart,
      full_name: data.fullName,
      email: data.email.toLowerCase(),
      phone: data.phone ?? null,
      attendee_role: data.role,
      notes: data.notes ?? null,
    });
    if (error) {
      if (error.code === "23505") return { ok: false, reason: "duplicate" };
      console.error("booking failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });

export const submitOrder = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => orderSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // The price comes from the catalogue, never from the visitor; the schema has already
    // rejected formats without one.
    const unitPrice = bookPrice(data.bookId, data.format);
    if (unitPrice === null) return { ok: false, reason: "failed" };
    const print = data.format === "print";
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("book_orders").insert({
      book_id: data.bookId,
      format: data.format,
      quantity: data.quantity,
      unit_price: unitPrice,
      full_name: data.fullName,
      email: data.email.toLowerCase(),
      phone: data.phone ?? null,
      governorate: print ? (data.governorate ?? null) : null,
      city: print ? (data.city ?? null) : null,
      address: print ? (data.address ?? null) : null,
    });
    if (error) {
      console.error("book order failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });

export const submitFeedback = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => feedbackSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // A filled honeypot is a bot: answer as if saved, store nothing.
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("program_feedback").insert({
      program_id: data.programId,
      clarity: data.clarity,
      usefulness: data.usefulness,
      facilitator: data.facilitator,
      safety: data.safety,
      recommend: data.recommend,
      outcome_before: data.outcomeBefore,
      outcome_after: data.outcomeAfter,
      unmet_distress: data.distress === "yes",
      helped: data.helped ?? null,
      improve: data.improve ?? null,
    });
    if (error) {
      console.error("program feedback failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<SubmitResult> => {
    // A filled honeypot is a bot: answer as if saved, store nothing.
    if (data.website) return { ok: true };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      kind: data.kind,
      name: data.name,
      email: data.email.toLowerCase(),
      reference: data.reference ?? null,
      message: data.message,
    });
    if (error) {
      console.error("contact message failed", error.message);
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  });
