-- Allow anonymous visitors to read only games that their players explicitly shared.
-- The existing RLS policy "Anyone can view games explicitly shared publicly"
-- remains the row-level boundary; this grant does not expose private games.
GRANT SELECT ON TABLE public.games TO anon;
