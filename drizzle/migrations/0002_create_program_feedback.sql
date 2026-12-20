-- Anonymous post-program survey: no name, email or other identifying field.
-- Ratings are 1-5. outcome_before / outcome_after are a retrospective self-rating of the
-- program's outcome, both given after the last session.
CREATE TABLE public.program_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  program_id text NOT NULL,
  clarity smallint NOT NULL CHECK (clarity BETWEEN 1 AND 5),
  usefulness smallint NOT NULL CHECK (usefulness BETWEEN 1 AND 5),
  facilitator smallint NOT NULL CHECK (facilitator BETWEEN 1 AND 5),
  safety smallint NOT NULL CHECK (safety BETWEEN 1 AND 5),
  recommend smallint NOT NULL CHECK (recommend BETWEEN 1 AND 5),
  outcome_before smallint NOT NULL CHECK (outcome_before BETWEEN 1 AND 5),
  outcome_after smallint NOT NULL CHECK (outcome_after BETWEEN 1 AND 5),
  unmet_distress boolean NOT NULL,
  helped text CHECK (char_length(helped) <= 1000),
  improve text CHECK (char_length(improve) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.program_feedback TO service_role;
ALTER TABLE public.program_feedback ENABLE ROW LEVEL SECURITY;
