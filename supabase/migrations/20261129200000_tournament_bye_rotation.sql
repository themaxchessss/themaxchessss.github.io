-- MaxChess tournament bye rotation.
-- When an odd-sized field advances to the next Swiss-style round, award the bye
-- to the lowest-scoring eligible player who has not already received one.
-- A repeat bye is used only when every player has already received a bye.

CREATE OR REPLACE FUNCTION public.score_maxchess_tournament_game()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
declare
  m public.tournament_matches%rowtype;
  total_rounds integer;
  active_round integer;
  unfinished integer;
  player_ids uuid[];
  paired boolean[];
  n integer;
  i integer;
  j integer;
  opponent_index integer;
  bye_index integer;
  white_id uuid;
  black_id uuid;
  new_game_id uuid;
begin
  if old.status='active' and new.status in ('white_won','black_won','draw') then
    select * into m from public.tournament_matches where game_id=new.id for update;
    if found and m.status='in_progress' then
      update public.tournament_matches set status='completed', result=new.status where id=m.id;
      if new.status='white_won' then
        update public.tournament_players set points=points+1,wins=wins+1,games_played=games_played+1 where tournament_id=m.tournament_id and user_id=m.white_player;
        update public.tournament_players set losses=losses+1,games_played=games_played+1 where tournament_id=m.tournament_id and user_id=m.black_player;
      elsif new.status='black_won' then
        update public.tournament_players set losses=losses+1,games_played=games_played+1 where tournament_id=m.tournament_id and user_id=m.white_player;
        update public.tournament_players set points=points+1,wins=wins+1,games_played=games_played+1 where tournament_id=m.tournament_id and user_id=m.black_player;
      else
        update public.tournament_players set points=points+0.5,draws=draws+1,games_played=games_played+1 where tournament_id=m.tournament_id and user_id in (m.white_player,m.black_player);
      end if;

      select rounds_total into total_rounds from public.tournaments where id=m.tournament_id;
      active_round := m.round_number;
      select count(*) into unfinished from public.tournament_matches
        where tournament_id=m.tournament_id and round_number=active_round and status not in ('completed','bye');
      if unfinished=0 then
        if active_round < coalesce(total_rounds,1) then
          select array_agg(tp.user_id order by tp.points desc, coalesce(p.rating,1200) desc, tp.joined_at asc, tp.user_id)
            into player_ids
            from public.tournament_players tp left join public.profiles p on p.id=tp.user_id
            where tp.tournament_id=m.tournament_id;
          n := coalesce(array_length(player_ids,1),0);
          paired := array_fill(false, ARRAY[n]);

          if mod(n,2)=1 then
            select idx into bye_index
            from generate_subscripts(player_ids,1) as s(idx)
            join public.tournament_players tp on tp.tournament_id=m.tournament_id and tp.user_id=player_ids[idx]
            left join public.profiles p on p.id=tp.user_id
            where not exists (
              select 1 from public.tournament_matches prior
              where prior.tournament_id=m.tournament_id and prior.status='bye'
                and prior.white_player=player_ids[idx]
            )
            order by tp.points asc, coalesce(p.rating,1200) asc, tp.joined_at desc, player_ids[idx]
            limit 1;
            if bye_index is null then
              select idx into bye_index
              from generate_subscripts(player_ids,1) as s(idx)
              join public.tournament_players tp on tp.tournament_id=m.tournament_id and tp.user_id=player_ids[idx]
              order by tp.points asc, coalesce((select rating from public.profiles where id=tp.user_id),1200) asc, tp.joined_at desc, player_ids[idx]
              limit 1;
            end if;
            paired[bye_index] := true;
            insert into public.tournament_matches(tournament_id,round_number,white_player,status,result)
              values(m.tournament_id,active_round+1,player_ids[bye_index],'bye','bye');
            update public.tournament_players set points=points+1,wins=wins+1,games_played=games_played+1
              where tournament_id=m.tournament_id and user_id=player_ids[bye_index];
          end if;

          i := 1;
          while i <= n loop
            if paired[i] then i := i+1; continue; end if;
            opponent_index := null;
            j := i+1;
            while j <= n loop
              if not paired[j] and not exists (
                select 1 from public.tournament_matches prior
                where prior.tournament_id=m.tournament_id
                  and ((prior.white_player=player_ids[i] and prior.black_player=player_ids[j])
                    or (prior.white_player=player_ids[j] and prior.black_player=player_ids[i]))
              ) then opponent_index := j; exit; end if;
              j := j+1;
            end loop;
            if opponent_index is null then
              j := i+1;
              while j <= n loop
                if not paired[j] then opponent_index := j; exit; end if;
                j := j+1;
              end loop;
            end if;
            if opponent_index is not null then
              if mod(active_round+1,2)=1 then white_id:=player_ids[i];black_id:=player_ids[opponent_index];
              else white_id:=player_ids[opponent_index];black_id:=player_ids[i]; end if;
              insert into public.games(white_player,black_player,fen,pgn,status,time_control)
                select white_id,black_id,'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1','', 'active',t.time_control
                from public.tournaments t where t.id=m.tournament_id
                returning id into new_game_id;
              insert into public.tournament_matches(tournament_id,round_number,white_player,black_player,game_id,status)
                values(m.tournament_id,active_round+1,white_id,black_id,new_game_id,'in_progress');
              paired[i] := true;
              paired[opponent_index] := true;
            end if;
            i := i+1;
          end loop;
        else
          update public.tournaments set status='completed' where id=m.tournament_id;
        end if;
      end if;
    end if;
  end if;
  return new;
end;
$function$;
