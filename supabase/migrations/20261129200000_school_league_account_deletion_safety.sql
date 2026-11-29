-- Keep account deletion from being blocked by a class match result reporter.
-- Completed scores remain visible if the reporter later deletes their account.

alter table public.school_league_fixtures
  drop constraint if exists school_league_fixture_score_pair;
alter table public.school_league_fixtures
  add constraint school_league_fixture_score_pair check (
    (status = 'scheduled'
      and home_points is null and away_points is null
      and reported_by is null and reported_at is null)
    or
    (status = 'completed'
      and home_points is not null and away_points is not null
      and home_points between 0 and 100
      and away_points between 0 and 100
      and reported_at is not null)
  );

alter table public.school_league_fixtures
  drop constraint if exists school_league_fixtures_reported_by_fkey;
alter table public.school_league_fixtures
  add constraint school_league_fixtures_reported_by_fkey
  foreign key (reported_by) references auth.users(id) on delete set null;

create index if not exists school_league_fixtures_reported_by_idx
  on public.school_league_fixtures(reported_by);

create or replace function public.maxchess_school_league_create(p_name text, p_season text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_id uuid;
  v_code text;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  if not exists (select 1 from public.school_classes where teacher_id = auth.uid()) then
    raise exception 'Create or manage a class first. A league organizer must own a school class.';
  end if;
  if char_length(btrim(coalesce(p_name, ''))) not between 3 and 80 then
    raise exception 'League name must be 3–80 characters.';
  end if;
  if char_length(btrim(coalesce(p_season, ''))) not between 2 and 40 then
    raise exception 'Season must be 2–40 characters.';
  end if;
  insert into public.school_leagues(name, season, created_by)
  values (btrim(p_name), btrim(p_season), auth.uid())
  returning id, join_code into v_id, v_code;
  return jsonb_build_object('id', v_id, 'name', btrim(p_name), 'season', btrim(p_season), 'join_code', v_code, 'status', 'registration');
end;
$function$;

revoke all on function public.maxchess_school_league_create(text, text) from public, anon;
grant execute on function public.maxchess_school_league_create(text, text) to authenticated;
