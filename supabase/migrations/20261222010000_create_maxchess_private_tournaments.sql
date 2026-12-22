-- Private tournaments are isolated from the public MaxChess tournament list.
create table if not exists public.maxchess_private_tournaments (
  id uuid primary key default gen_random_uuid(),
  private_area_id uuid not null references public.maxchess_private_areas(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 3 and 70),
  description text not null default '' check (char_length(description) <= 500),
  time_control text not null default '10+0' check (time_control in ('0+0','1+0','3+0','5+0','10+0','15+10')),
  starts_at timestamptz not null,
  rounds_total integer not null default 3 check (rounds_total between 1 and 10),
  max_players integer not null default 32 check (max_players between 2 and 64),
  status text not null default 'upcoming' check (status in ('upcoming','in_progress','completed','cancelled')),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists maxchess_private_tournaments_area_idx on public.maxchess_private_tournaments(private_area_id, starts_at);
create table if not exists public.maxchess_private_tournament_players (
  tournament_id uuid not null references public.maxchess_private_tournaments(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  username text not null check (char_length(username) between 1 and 30),
  joined_at timestamptz not null default now(),
  primary key (tournament_id, user_id)
);
create index if not exists maxchess_private_tournament_players_user_idx on public.maxchess_private_tournament_players(user_id);
alter table public.maxchess_private_tournaments enable row level security;
alter table public.maxchess_private_tournament_players enable row level security;
revoke all on public.maxchess_private_tournaments from anon, authenticated;
revoke all on public.maxchess_private_tournament_players from anon, authenticated;
grant all on public.maxchess_private_tournaments to service_role;
grant all on public.maxchess_private_tournament_players to service_role;
