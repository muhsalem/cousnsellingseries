CREATE TABLE public.program_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id text NOT NULL,
  cohort_start date NOT NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  attendee_role text NOT NULL,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX program_bookings_unique_email ON public.program_bookings (program_id, cohort_start, lower(email));
GRANT ALL ON public.program_bookings TO service_role;
ALTER TABLE public.program_bookings ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.interest_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  email text NOT NULL,
  book text NOT NULL,
  attendee_role text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.interest_signups TO service_role;
ALTER TABLE public.interest_signups ENABLE ROW LEVEL SECURITY;