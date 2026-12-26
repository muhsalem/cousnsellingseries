-- One-year retention from the privacy policy (src/data/privacy.ts), as one function.
-- Called daily by POST /api/cron/retention with the service role; nobody else may run it.
-- Kept: paid or sent book orders (financial records), unanswered contact messages,
-- anonymous survey answers, and learning progress while the account exists.
CREATE OR REPLACE FUNCTION public.purge_expired_form_data()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  cutoff timestamptz := now() - interval '1 year';
  n_interest integer;
  n_bookings integer;
  n_messages integer;
  n_orders integer;
BEGIN
  DELETE FROM public.interest_signups WHERE created_at < cutoff;
  GET DIAGNOSTICS n_interest = ROW_COUNT;
  DELETE FROM public.program_bookings WHERE created_at < cutoff;
  GET DIAGNOSTICS n_bookings = ROW_COUNT;
  DELETE FROM public.contact_messages WHERE created_at < cutoff AND status <> 'new';
  GET DIAGNOSTICS n_messages = ROW_COUNT;
  DELETE FROM public.book_orders WHERE created_at < cutoff AND status IN ('pending', 'cancelled');
  GET DIAGNOSTICS n_orders = ROW_COUNT;
  RETURN jsonb_build_object(
    'interest_signups', n_interest,
    'program_bookings', n_bookings,
    'contact_messages', n_messages,
    'book_orders', n_orders
  );
END;
$$;
REVOKE ALL ON FUNCTION public.purge_expired_form_data() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_expired_form_data() TO service_role;
