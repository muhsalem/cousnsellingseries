import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { messageStatusInput, orderStatusInput, summarizeFeedback, type FeedbackRow } from "./admin";

/** Most recent rows shown per table; the one-year retention keeps the tables small. */
const LIMIT = 200;

async function adminClient() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin;
}

async function isAdmin(userId: string) {
  const db = await adminClient();
  const { data, error } = await db.from("admin_users").select("user_id").eq("user_id", userId).maybeSingle();
  if (error) {
    console.error("admin check failed", error.message);
    return false;
  }
  return data !== null;
}

/** Signed in and listed in admin_users; checked on the server for every admin call. */
const requireAdmin = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    if (!(await isAdmin(context.userId))) throw new Error("Forbidden");
    return next();
  });

export const getAdminAccess = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => ({ admin: await isAdmin(context.userId) }));

export const getAdminData = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async () => {
    const db = await adminClient();
    const [messages, orders, bookings, interest, feedback] = await Promise.all([
      db.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(LIMIT),
      db.from("book_orders").select("*").order("created_at", { ascending: false }).limit(LIMIT),
      db.from("program_bookings").select("*").order("created_at", { ascending: false }).limit(LIMIT),
      db.from("interest_signups").select("*").order("created_at", { ascending: false }).limit(LIMIT),
      db.from("program_feedback").select("*").order("created_at", { ascending: false }),
    ]);
    const failed = [messages, orders, bookings, interest, feedback].find((r) => r.error);
    if (failed?.error) {
      console.error("admin data read failed", failed.error.message);
      throw new Error("تعذّر تحميل البيانات الآن.");
    }
    return {
      messages: messages.data ?? [],
      orders: orders.data ?? [],
      bookings: bookings.data ?? [],
      interest: interest.data ?? [],
      feedback: summarizeFeedback((feedback.data ?? []) as FeedbackRow[]),
    };
  });

export const setMessageStatus = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((input: unknown) => messageStatusInput.parse(input))
  .handler(async ({ data }) => {
    const db = await adminClient();
    const { error } = await db.from("contact_messages").update({ status: data.status }).eq("id", data.id);
    if (error) {
      console.error("message status update failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

export const setOrderStatus = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((input: unknown) => orderStatusInput.parse(input))
  .handler(async ({ data }) => {
    const db = await adminClient();
    const { error } = await db.from("book_orders").update({ status: data.status }).eq("id", data.id);
    if (error) {
      console.error("order status update failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
