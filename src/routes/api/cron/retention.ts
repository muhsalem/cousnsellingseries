import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

/**
 * Daily retention clean-up promised in the privacy policy: deletes form data older
 * than one year (see drizzle/migrations/0005_create_retention_purge.sql for what is kept).
 * Only a scheduled job holding LOVABLE_CRON_SECRET may call it.
 */
export const Route = createFileRoute("/api/cron/retention")({
  server: {
    handlers: {
      GET: () => new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } }),
      POST: async ({ request }) => {
        const denied = await authenticateCronRequest(request);
        if (denied) return denied;
        try {
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin.rpc("purge_expired_form_data");
          if (error) throw new Error(error.message);
          return Response.json({ ok: true, deleted: data });
        } catch (err) {
          console.error("retention purge failed", err instanceof Error ? err.message : err);
          return Response.json({ ok: false }, { status: 500 });
        }
      },
    },
  },
});
