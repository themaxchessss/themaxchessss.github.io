-- Permission-based MaxChess school leagues.
-- Student-facing access is read-only and limited to leagues containing their class.
-- Only class teachers may register a class or report results; only the organizer manages fixtures.

create table if not exists public.school_leagues (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 3 and 80),
  season text not null check (char_length(btrim(season)) between 2 and 40),
  join_code text not null unique default upper(substr(encode(extensions.gen_random_bytes(8), 'hex'), 1, 8)),
  status text not null default 'registration' check (status in ('registration', 'active', 'completed')),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.school_league_teams (
  league_id uuid not null references public.school_leagues(id) on delete cascade,
  class_id uuid not null references public.school_classes(id) on delete cascade,
  joined_by uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (league_id, class_id)
);

create table if not exists public.school_league_fixtures (
  id uuid primary key default gen_random_uuid(),
  league_id uuid not null references public.school_leagues(id) on delete cascade,
  round_number integer not null check (round_number > 0),
  home_class_id uuid not null references public.school_classes(id) on delete cascade,
  away_class_id uuid not null references public.school_classes(id) on delete cascade,
  scheduled_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'completed')),
  home_points numeric(5,2),
  away_points numeric(5,2),
  reported_by uuid references auth.users(id) on delete set null,
  reported_at timestamptz,
  created_at timestamptz not null default now(),
  constraint school_league_fixture_distinct_teams check (home_class_id <> away_class_id),
  constraint school_league_fixture_score_pair check (
    (status = 'scheduled' and home_points is null and away_points is null and reported_by is null and reported_at is null)
    or
    (status = 'completed'
      and home_points is not null and away_points is not null
      and home_points between 0 and 100
      and away_points between 0 and 100
      and reported_at is not null)
  ),
  unique (league_id, round_number, home_class_id, away_class_id)
);

alter table public.school_leagues enable row level security;
alter table public.school_league_teams enable row level security;
alter table public.school_league_fixtures enable row level security;

revoke all on table public.school_leagues, public.school_league_teams, public.school_league_fixtures from public, anon, authenticated;
grant all on table public.school_leagues, public.school_league_teams, public.school_league_fixtures to service_role;

create index if not exists school_leagues_created_by_idx on public.school_leagues(created_by, created_at desc);
create index if not exists school_league_teams_class_id_idx on public.school_league_teams(class_id);
create index if not exists school_league_teams_joined_by_idx on public.school_league_teams(joined_by);
create index if not exists school_league_fixtures_league_round_idx on public.school_league_fixtures(league_id, round_number, scheduled_at);
create index if not exists school_league_fixtures_home_class_idx on public.school_league_fixtures(home_class_id);
create index if not exists school_league_fixtures_away_class_idx on public.school_league_fixtures(away_class_id);
create index if not exists school_league_fixtures_reported_by_idx on public.school_league_fixtures(reported_by);
create unique index if not exists school_league_fixture_pair_round_unique
  on public.school_league_fixtures (
    league_id, round_number,
    least(home_class_id, away_class_id),
    greatest(home_class_id, away_class_id)
  );

CREATE OR REPLACE FUNCTION public.maxchess_school_league_complete(p_league_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null or not exists (select 1 from public.school_leagues where id = p_league_id and created_by = auth.uid() and status = 'active') then
    raise exception 'Only the organizer can complete an active league.';
  end if;
  if exists (select 1 from public.school_league_fixtures where league_id = p_league_id and status = 'scheduled') then
    raise exception 'Record or cancel every scheduled fixture before completing the league.';
  end if;
  update public.school_leagues set status = 'completed' where id = p_league_id and created_by = auth.uid();
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_create(p_name text, p_season text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_create_fixture(p_league_id uuid, p_round_number integer, p_home_class_id uuid, p_away_class_id uuid, p_scheduled_at timestamp with time zone)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_league public.school_leagues%rowtype;
  v_fixture_id uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  select * into v_league from public.school_leagues where id = p_league_id for update;
  if not found or v_league.created_by <> auth.uid() then
    raise exception 'Only the league organizer can schedule fixtures.';
  end if;
  if v_league.status = 'completed' then raise exception 'This league has finished.'; end if;
  if p_round_number is null or p_round_number < 1 or p_home_class_id = p_away_class_id then
    raise exception 'Choose a valid round and two different classes.';
  end if;
  if p_scheduled_at is null then raise exception 'Choose a fixture date and time.'; end if;
  if not exists (select 1 from public.school_league_teams where league_id = p_league_id and class_id = p_home_class_id)
     or not exists (select 1 from public.school_league_teams where league_id = p_league_id and class_id = p_away_class_id) then
    raise exception 'Both classes must be registered in this league.';
  end if;

  insert into public.school_league_fixtures(league_id, round_number, home_class_id, away_class_id, scheduled_at)
  values (p_league_id, p_round_number, p_home_class_id, p_away_class_id, p_scheduled_at)
  returning id into v_fixture_id;
  return v_fixture_id;
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_fixtures(p_league_id uuid)
 RETURNS TABLE(fixture_id uuid, round_number integer, home_class_id uuid, home_class_name text, away_class_id uuid, away_class_name text, scheduled_at timestamp with time zone, fixture_status text, home_points numeric, away_points numeric, reported_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null or not exists (
    select 1 from public.school_leagues l
    where l.id = p_league_id
      and (
        l.created_by = auth.uid()
        or exists (
          select 1 from public.school_league_teams lt
          join public.school_classes c on c.id = lt.class_id
          where lt.league_id = l.id
            and (c.teacher_id = auth.uid() or exists (
              select 1 from public.school_members sm
              where sm.class_id = c.id and sm.student_id = auth.uid()
            ))
        )
      )
  ) then
    raise exception 'You are not a member of this school league.';
  end if;

  return query
  select f.id, f.round_number, f.home_class_id, hc.class_name,
         f.away_class_id, ac.class_name, f.scheduled_at, f.status,
         f.home_points, f.away_points, f.reported_at
  from public.school_league_fixtures f
  join public.school_classes hc on hc.id = f.home_class_id
  join public.school_classes ac on ac.id = f.away_class_id
  where f.league_id = p_league_id
  order by f.round_number, f.scheduled_at, f.created_at;
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_join(p_code text, p_class_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_league public.school_leagues%rowtype;
  v_class public.school_classes%rowtype;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  select * into v_league
  from public.school_leagues
  where join_code = upper(trim(coalesce(p_code, '')))
  for update;
  if not found or v_league.status <> 'registration' then
    raise exception 'That league code is invalid or registration has closed.';
  end if;

  select * into v_class
  from public.school_classes
  where id = p_class_id and teacher_id = auth.uid();
  if not found then
    raise exception 'Only the teacher who owns a class can register it in a school league.';
  end if;

  insert into public.school_league_teams(league_id, class_id, joined_by)
  values (v_league.id, v_class.id, auth.uid())
  on conflict (league_id, class_id) do nothing;

  return jsonb_build_object('joined', true, 'league_name', v_league.name, 'class_name', v_class.class_name);
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_my()
 RETURNS TABLE(league_id uuid, league_name text, season text, league_status text, join_code text, organizer boolean, created_at timestamp with time zone)
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
  select l.id, l.name, l.season, l.status,
         case when l.created_by = (select auth.uid()) then l.join_code else null end,
         l.created_by = (select auth.uid()),
         l.created_at
  from public.school_leagues l
  where l.created_by = (select auth.uid())
     or exists (
       select 1
       from public.school_league_teams lt
       join public.school_classes c on c.id = lt.class_id
       where lt.league_id = l.id
         and (
           c.teacher_id = (select auth.uid())
           or exists (
             select 1 from public.school_members sm
             where sm.class_id = c.id and sm.student_id = (select auth.uid())
           )
         )
     )
  order by l.created_at desc;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_report_result(p_fixture_id uuid, p_home_points numeric, p_away_points numeric)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_fixture public.school_league_fixtures%rowtype;
  v_league public.school_leagues%rowtype;
  v_can_report boolean;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  if p_home_points is null or p_away_points is null
     or p_home_points < 0 or p_away_points < 0
     or p_home_points > 100 or p_away_points > 100
     or mod(p_home_points * 2, 1) <> 0 or mod(p_away_points * 2, 1) <> 0 then
    raise exception 'Enter valid match scores in half-point increments (0–100).';
  end if;

  select * into v_fixture from public.school_league_fixtures where id = p_fixture_id for update;
  if not found or v_fixture.status <> 'scheduled' then
    raise exception 'This fixture is not available for a result.';
  end if;
  select * into v_league from public.school_leagues where id = v_fixture.league_id;
  if not found or v_league.status <> 'active' then
    raise exception 'The league must be active before results can be recorded.';
  end if;

  v_can_report := v_league.created_by = auth.uid()
    or exists (select 1 from public.school_classes c where c.id = v_fixture.home_class_id and c.teacher_id = auth.uid())
    or exists (select 1 from public.school_classes c where c.id = v_fixture.away_class_id and c.teacher_id = auth.uid());
  if not v_can_report then raise exception 'Only the organizer or a participating class teacher can report results.'; end if;

  update public.school_league_fixtures
  set status = 'completed', home_points = p_home_points, away_points = p_away_points,
      reported_by = auth.uid(), reported_at = now()
  where id = p_fixture_id and status = 'scheduled';
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_standings(p_league_id uuid)
 RETURNS TABLE(class_id uuid, class_name text, matches_played integer, wins integer, draws integer, losses integer, league_points integer, board_points numeric)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null or not exists (
    select 1 from public.school_leagues l
    where l.id = p_league_id
      and (
        l.created_by = auth.uid()
        or exists (
          select 1 from public.school_league_teams lt
          join public.school_classes c on c.id = lt.class_id
          where lt.league_id = l.id
            and (c.teacher_id = auth.uid() or exists (
              select 1 from public.school_members sm
              where sm.class_id = c.id and sm.student_id = auth.uid()
            ))
        )
      )
  ) then
    raise exception 'You are not a member of this school league.';
  end if;

  return query
  with league_teams as (
    select c.id, c.class_name
    from public.school_league_teams lt
    join public.school_classes c on c.id = lt.class_id
    where lt.league_id = p_league_id
  ),
  results as (
    select f.home_class_id as team_id, 1 as played,
      case when f.home_points > f.away_points then 1 else 0 end as won,
      case when f.home_points = f.away_points then 1 else 0 end as drawn,
      case when f.home_points < f.away_points then 1 else 0 end as lost,
      case when f.home_points > f.away_points then 3 when f.home_points = f.away_points then 1 else 0 end as points,
      f.home_points as board_points
    from public.school_league_fixtures f
    where f.league_id = p_league_id and f.status = 'completed'
    union all
    select f.away_class_id as team_id, 1 as played,
      case when f.away_points > f.home_points then 1 else 0 end as won,
      case when f.away_points = f.home_points then 1 else 0 end as drawn,
      case when f.away_points < f.home_points then 1 else 0 end as lost,
      case when f.away_points > f.home_points then 3 when f.away_points = f.home_points then 1 else 0 end as points,
      f.away_points as board_points
    from public.school_league_fixtures f
    where f.league_id = p_league_id and f.status = 'completed'
  )
  select t.id, t.class_name,
    coalesce(sum(r.played), 0)::integer,
    coalesce(sum(r.won), 0)::integer,
    coalesce(sum(r.drawn), 0)::integer,
    coalesce(sum(r.lost), 0)::integer,
    coalesce(sum(r.points), 0)::integer,
    coalesce(sum(r.board_points), 0)::numeric
  from league_teams t
  left join results r on r.team_id = t.id
  group by t.id, t.class_name
  order by coalesce(sum(r.points), 0) desc, coalesce(sum(r.board_points), 0) desc, t.class_name;
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_start(p_league_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_count integer;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  if not exists (select 1 from public.school_leagues where id = p_league_id and created_by = auth.uid() and status = 'registration') then
    raise exception 'Only the organizer can start a league that is accepting teams.';
  end if;
  select count(*) into v_count from public.school_league_teams where league_id = p_league_id;
  if v_count < 2 then raise exception 'At least two class teams must join before the league can start.'; end if;
  update public.school_leagues set status = 'active' where id = p_league_id and created_by = auth.uid();
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_teams(p_league_id uuid)
 RETURNS TABLE(class_id uuid, class_name text, joined_at timestamp with time zone, my_class boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
begin
  if auth.uid() is null or not exists (
    select 1 from public.school_leagues l
    where l.id = p_league_id
      and (
        l.created_by = auth.uid()
        or exists (
          select 1 from public.school_league_teams lt
          join public.school_classes c on c.id = lt.class_id
          where lt.league_id = l.id
            and (c.teacher_id = auth.uid() or exists (
              select 1 from public.school_members sm
              where sm.class_id = c.id and sm.student_id = auth.uid()
            ))
        )
      )
  ) then
    raise exception 'You are not a member of this school league.';
  end if;

  return query
  select c.id, c.class_name, lt.joined_at, (c.teacher_id = auth.uid())
  from public.school_league_teams lt
  join public.school_classes c on c.id = lt.class_id
  where lt.league_id = p_league_id
  order by c.class_name;
end;
$function$


CREATE OR REPLACE FUNCTION public.maxchess_school_league_cancel_fixture(p_fixture_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  v_fixture public.school_league_fixtures%rowtype;
  v_owner uuid;
begin
  if auth.uid() is null then raise exception 'Sign in first.'; end if;
  select * into v_fixture
  from public.school_league_fixtures
  where id = p_fixture_id
  for update;
  if not found or v_fixture.status <> 'scheduled' then
    raise exception 'Only a scheduled fixture can be cancelled.';
  end if;
  select created_by into v_owner
  from public.school_leagues
  where id = v_fixture.league_id;
  if v_owner is null or v_owner <> auth.uid() then
    raise exception 'Only the league organizer can cancel a fixture.';
  end if;
  delete from public.school_league_fixtures
  where id = p_fixture_id and status = 'scheduled';
end;
$function$


revoke all on function public.maxchess_school_league_cancel_fixture(uuid) from public, anon;
revoke all on function public.maxchess_school_league_create(text, text) from public, anon;
revoke all on function public.maxchess_school_league_join(text, uuid) from public, anon;
revoke all on function public.maxchess_school_league_my() from public, anon;
revoke all on function public.maxchess_school_league_teams(uuid) from public, anon;
revoke all on function public.maxchess_school_league_create_fixture(uuid, integer, uuid, uuid, timestamptz) from public, anon;
revoke all on function public.maxchess_school_league_fixtures(uuid) from public, anon;
revoke all on function public.maxchess_school_league_report_result(uuid, numeric, numeric) from public, anon;
revoke all on function public.maxchess_school_league_standings(uuid) from public, anon;
revoke all on function public.maxchess_school_league_start(uuid) from public, anon;
revoke all on function public.maxchess_school_league_complete(uuid) from public, anon;

grant execute on function public.maxchess_school_league_cancel_fixture(uuid) to authenticated;
grant execute on function public.maxchess_school_league_create(text, text) to authenticated;
grant execute on function public.maxchess_school_league_join(text, uuid) to authenticated;
grant execute on function public.maxchess_school_league_my() to authenticated;
grant execute on function public.maxchess_school_league_teams(uuid) to authenticated;
grant execute on function public.maxchess_school_league_create_fixture(uuid, integer, uuid, uuid, timestamptz) to authenticated;
grant execute on function public.maxchess_school_league_fixtures(uuid) to authenticated;
grant execute on function public.maxchess_school_league_report_result(uuid, numeric, numeric) to authenticated;
grant execute on function public.maxchess_school_league_standings(uuid) to authenticated;
grant execute on function public.maxchess_school_league_start(uuid) to authenticated;
grant execute on function public.maxchess_school_league_complete(uuid) to authenticated;
