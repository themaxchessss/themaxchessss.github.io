create table if not exists public.maxchess_private_areas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{0,47}$'),
  title text not null check (char_length(title) between 1 and 100),
  content text not null default '' check (char_length(content) <= 50000),
  password_salt text not null,
  password_hash text not null,
  password_iterations integer not null default 310000 check (password_iterations between 100000 and 1000000),
  enabled boolean not null default true,
  failed_attempts integer not null default 0 check (failed_attempts between 0 and 100),
  locked_until timestamptz,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.maxchess_private_areas enable row level security;
revoke all on table public.maxchess_private_areas from anon, authenticated;
grant all on table public.maxchess_private_areas to service_role;
