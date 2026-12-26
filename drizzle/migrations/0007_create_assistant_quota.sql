-- Question limits for the site assistant (/assistant), so one visitor or a flood of visitors
-- cannot run up the AI bill. Rows hold a one-way hash of the visitor's IP address, never the
-- address itself, and are deleted after two days by purge_expired_form_data().
CREATE TABLE IF NOT EXISTS public.assistant_quota (
  bucket text NOT NULL CHECK (char_length(bucket) BETWEEN 1 AND 100),
  window_start timestamptz NOT NULL,
  used integer NOT NULL DEFAULT 0 CHECK (used >= 0),
  PRIMARY KEY (bucket, window_start)
);
GRANT ALL ON public.assistant_quota TO service_role;
ALTER TABLE public.assistant_quota ENABLE ROW LEVEL SECURITY;

-- Counts one question and says whether it may be answered: 'ok', 'visitor' (this visitor's
-- hourly limit is used up) or 'global' (the site's daily limit is used up).
CREATE OR REPLACE FUNCTION public.take_assistant_quota(p_visitor text, p_visitor_limit integer, p_global_limit integer)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  n integer;
BEGIN
  INSERT INTO public.assistant_quota AS q (bucket, window_start, used)
  VALUES ('v:' || p_visitor, date_trunc('hour', now()), 1)
  ON CONFLICT (bucket, window_start) DO UPDATE SET used = q.used + 1
  RETURNING used INTO n;
  IF n > p_visitor_limit THEN
    RETURN 'visitor';
  END IF;

  INSERT INTO public.assistant_quota AS q (bucket, window_start, used)
  VALUES ('global', date_trunc('day', now()), 1)
  ON CONFLICT (bucket, window_start) DO UPDATE SET used = q.used + 1
  RETURNING used INTO n;
  IF n > p_global_limit THEN
    RETURN 'global';
  END IF;
  RETURN 'ok';
END;
$$;
REVOKE ALL ON FUNCTION public.take_assistant_quota(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.take_assistant_quota(text, integer, integer) TO service_role;

-- The daily purge from 0005, now also clearing assistant counters older than two days.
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
  n_quota integer;
BEGIN
  DELETE FROM public.interest_signups WHERE created_at < cutoff;
  GET DIAGNOSTICS n_interest = ROW_COUNT;
  DELETE FROM public.program_bookings WHERE created_at < cutoff;
  GET DIAGNOSTICS n_bookings = ROW_COUNT;
  DELETE FROM public.contact_messages WHERE created_at < cutoff AND status <> 'new';
  GET DIAGNOSTICS n_messages = ROW_COUNT;
  DELETE FROM public.book_orders WHERE created_at < cutoff AND status IN ('pending', 'cancelled');
  GET DIAGNOSTICS n_orders = ROW_COUNT;
  DELETE FROM public.assistant_quota WHERE window_start < now() - interval '2 days';
  GET DIAGNOSTICS n_quota = ROW_COUNT;
  RETURN jsonb_build_object(
    'interest_signups', n_interest,
    'program_bookings', n_bookings,
    'contact_messages', n_messages,
    'book_orders', n_orders,
    'assistant_quota', n_quota
  );
END;
$$;
REVOKE ALL ON FUNCTION public.purge_expired_form_data() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_expired_form_data() TO service_role;
