-- MaxChess recovery codes are high-entropy secrets. Only the service role may read or write their hashes.
create table if not exists public.maxchess_recovery_codes (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  code_salt text not null,
  code_hash text not null,
  failed_attempts integer not null default 0 check (failed_attempts >= 0 and failed_attempts <= 5),
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists maxchess_recovery_codes_email_unique
  on public.maxchess_recovery_codes (lower(email));
alter table public.maxchess_recovery_codes enable row level security;
revoke all on public.maxchess_recovery_codes from anon, authenticated;
grant all on public.maxchess_recovery_codes to service_role;
