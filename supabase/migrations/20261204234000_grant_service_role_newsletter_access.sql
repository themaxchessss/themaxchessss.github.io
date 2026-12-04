-- The newsletter publisher uses the Supabase service role from its Edge Function.
-- Grant only the table privileges needed for reading and upserting the latest edition.
-- Row Level Security remains enabled; service_role bypasses RLS by design.
GRANT SELECT, INSERT, UPDATE ON TABLE public.maxchess_newsletter TO service_role;
