-- Owner-only one-time email challenge used after Lichess account verification.
-- Challenge hashes only; raw six-digit codes are never stored.
create table if not exists public.owner_email_challenges (
  owner_id uuid primary key,
  challenge_id uuid not null unique,
  code_hash text not null,
  code_salt text not null,
  lichess_username text not null,
  created_at timestamptz not null default now(),
  last_sent_at timestamptz not null default now(),
  expires_at timestamptz not null,
  attempts integer not null default 0 check (attempts >= 0 and attempts <= 5),
  consumed_at timestamptz
);

alter table public.owner_email_challenges enable row level security;
revoke all on table public.owner_email_challenges from public, anon, authenticated;
grant select, insert, update, delete on table public.owner_email_challenges to service_role;
