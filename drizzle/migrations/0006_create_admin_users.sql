-- Accounts allowed into the admin dashboard (/admin). No row-level policies: only the
-- service role reads this table, from server functions, so members cannot list admins.
-- Add an admin after they create an account at /auth:
--   insert into public.admin_users (user_id) select id from auth.users where email = '<their email>';
CREATE TABLE public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
