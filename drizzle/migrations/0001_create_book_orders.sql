-- Book order requests. No payment happens on the site: the centre emails payment
-- instructions and marks the order paid and sent by hand.
CREATE TABLE public.book_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id text NOT NULL,
  format text NOT NULL CHECK (format IN ('digital', 'print')),
  quantity integer NOT NULL DEFAULT 1 CHECK (quantity BETWEEN 1 AND 10),
  unit_price numeric(10, 2) NOT NULL CHECK (unit_price >= 0),
  currency text NOT NULL DEFAULT 'EGP',
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  governorate text,
  city text,
  address text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'sent', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (format = 'digital' OR (phone IS NOT NULL AND governorate IS NOT NULL AND city IS NOT NULL AND address IS NOT NULL))
);
GRANT ALL ON public.book_orders TO service_role;
ALTER TABLE public.book_orders ENABLE ROW LEVEL SECURITY;
