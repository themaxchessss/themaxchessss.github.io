-- Enable live updates for MaxChess tournament lobbies, entries, pairings, and standings.
-- Row Level Security remains enabled on all three public tables.
alter publication supabase_realtime add table public.tournaments, public.tournament_players, public.tournament_matches;
