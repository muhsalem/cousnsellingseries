-- Messages and complaints from the contact page. The centre replies by email within
-- three working days; `status` tracks that: new -> answered -> closed.
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('inquiry', 'complaint', 'data', 'accessibility', 'suggestion')),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  reference text CHECK (char_length(reference) <= 150),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 3000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'answered', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contact_messages_status_created_idx ON public.contact_messages (status, created_at);
GRANT ALL ON public.contact_messages TO service_role;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
