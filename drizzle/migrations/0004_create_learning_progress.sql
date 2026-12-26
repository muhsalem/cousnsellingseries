-- Learning progress for signed-in members (src/lib/progress.functions.ts).
-- Rows are read and written with the member's own session, so row-level security
-- limits each member to their own rows. Deleting the account deletes its progress.
CREATE TABLE public.learning_progress (
  user_id uuid NOT NULL REFERENCES auth.users (id) ON DELETE CASCADE,
  content_type text NOT NULL CHECK (content_type IN ('video', 'material')),
  content_id text NOT NULL CHECK (char_length(content_id) BETWEEN 1 AND 120),
  progress_percent smallint NOT NULL DEFAULT 0 CHECK (progress_percent BETWEEN 0 AND 100),
  position_seconds integer NOT NULL DEFAULT 0 CHECK (position_seconds BETWEEN 0 AND 86400),
  completed_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, content_type, content_id)
);
ALTER TABLE public.learning_progress ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE ON public.learning_progress TO authenticated;
GRANT ALL ON public.learning_progress TO service_role;
CREATE POLICY learning_progress_select_own ON public.learning_progress
  FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY learning_progress_insert_own ON public.learning_progress
  FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY learning_progress_update_own ON public.learning_progress
  FOR UPDATE TO authenticated USING ((select auth.uid()) = user_id) WITH CHECK ((select auth.uid()) = user_id);
