import { createClient } from "npm:@supabase/supabase-js@2.58.0";
const corsHeaders = { "Access-Control-Allow-Origin": "https://themaxchessss.github.io", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
function reply(body: unknown, status = 200) { return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } }); }

function pgnWithResult(pgn: string | null, status: string) {
  if (!pgn) return pgn;
  const result = status === "white_won" ? "1-0" : status === "black_won" ? "0-1" : status === "draw" ? "1/2-1/2" : "*";
  let output = pgn;
  if (/^\[Result\s+"[^"]*"\]\s*$/m.test(output)) output = output.replace(/^\[Result\s+"[^"]*"\]\s*$/m, '[Result "' + result + '"]');
  else output = '[Result "' + result + '"]\n' + output;
  return output.replace(/(?:\*|1-0|0-1|1\/2-1\/2)\s*$/, result);
}

async function importCompletedGame(serverClient: any, game: any) {
  const imported: Array<{ username: string; url: string }> = [];
  if (!game?.pgn || game.status === "active") return imported;
  const playerIds = [...new Set([game.white_player, game.black_player].filter((id): id is string => typeof id === "string"))];
  for (const userId of playerIds) {
    const { data: tokenRow, error: tokenError } = await serverClient.from("lichess_oauth_tokens")
      .select("access_token,lichess_username").eq("user_id", userId).maybeSingle();
    if (tokenError) { console.error("Could not read a Lichess connection:", tokenError.message); continue; }
    if (!tokenRow?.access_token) continue;
    const { data: existing, error: existingError } = await serverClient.from("lichess_game_imports")
      .select("id").eq("user_id", userId).eq("game_id", game.id).maybeSingle();
    if (existingError) { console.error("Could not check Lichess import history:", existingError.message); continue; }
    if (existing) continue;
    try {
      const response = await fetch("https://lichess.org/api/import", {
        method: "POST",
        headers: { "Authorization": "Bearer " + tokenRow.access_token, "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
        body: new URLSearchParams({ pgn: game.pgn }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || typeof result.url !== "string" || typeof result.id !== "string") {
        console.error("Lichess game import failed for " + tokenRow.lichess_username + " (HTTP " + response.status + ").");
        continue;
      }
      const { error: recordError } = await serverClient.from("lichess_game_imports").insert({
        user_id: userId, game_id: game.id, lichess_game_id: result.id, lichess_url: result.url,
      });
      if (recordError) { console.error("Could not record Lichess import:", recordError.message); continue; }
      imported.push({ username: tokenRow.lichess_username, url: result.url });
    } catch (error) { console.error("Lichess import request failed:", error instanceof Error ? error.message : "unknown error"); }
  }
  return imported;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return reply({ error: "Sign in first." }, 401);
  const url = Deno.env.get("SUPABASE_URL") ?? "", publicKey = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ?? "", serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (!url || !publicKey || !serviceKey) return reply({ error: "Server configuration is incomplete." }, 500);
  const userClient = createClient(url, publicKey, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false, autoRefreshToken: false } });
  const serverClient = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const token = authHeader.slice(7), { data: userData, error: authError } = await userClient.auth.getUser(token), user = userData?.user;
    if (authError || !user) return reply({ error: "Your sign-in has expired." }, 401);
    const body = await req.json(), gameId = String(body?.game_id ?? ""), action = String(body?.action ?? "");
    if (!/^[0-9a-f-]{36}$/i.test(gameId) || !["resign","offer_draw","accept_draw","decline_draw","claim_timeout","press_clock"].includes(action)) return reply({ error: "Invalid game action." }, 400);
    const { data: game, error } = await userClient.from("games")
      .select("id,white_player,black_player,status,draw_offered_by,time_control,fen,white_ms,black_ms,last_clock_at,pgn,clock_press_pending,clock_press_player")
      .eq("id",gameId).maybeSingle();
    if (error || !game) return reply({ error: "Game not found or you are not a player." }, 404);
    if (game.status !== "active") return reply({ error: "This game has already finished." }, 409);
    const isWhite = game.white_player === user.id, isBlack = game.black_player === user.id;
    if (!isWhite && !isBlack) return reply({ error: "You are not a player in this game." }, 403);

    if (action === "press_clock") {
      const turn = String(game.fen || "").split(" ")[1] === "b" ? "b" : "w";
      const playerColor = isWhite ? "w" : "b";
      if (!game.clock_press_pending || game.clock_press_player !== user.id || turn === playerColor) {
        return reply({ error: "Make a move first. Your clock can only be pressed after your move." }, 409);
      }
      const { data: pressed, error: pressError } = await serverClient.from("games")
        .update({ clock_press_pending: false, clock_press_player: null })
        .eq("id", gameId).eq("fen", game.fen).eq("status", "active")
        .eq("clock_press_pending", true).eq("clock_press_player", user.id)
        .select("id,clock_press_pending,clock_press_player").maybeSingle();
      if (pressError) return reply({ error: pressError.message }, 400);
      if (!pressed) return reply({ error: "The turn has already changed. Refresh the game." }, 409);
      return reply({ pressed: true, game: pressed });
    }

    if (action === "claim_timeout") {
      const tc = String(game.time_control || "0+0").match(/^(\d+)\+(\d+)$/), baseMs = tc ? Number(tc[1])*60000 : 0;
      if (!baseMs) return reply({ remaining_ms: null, game: { id: gameId, status: "active" } });
      const turn = String(game.fen || "").split(" ")[1] === "b" ? "b" : "w";
      const initial = turn === "w" ? game.white_ms : game.black_ms;
      const remaining = (initial == null ? baseMs : Number(initial)) - Math.max(0,Date.now()-new Date(game.last_clock_at || new Date().toISOString()).getTime());
      if (remaining > 0) return reply({ remaining_ms: remaining, active_color: turn, game: { id: gameId, status: "active" } });
      const status = turn === "w" ? "black_won" : "white_won";
      const pgn = pgnWithResult(game.pgn, status);
      const update = serverClient.from("games").update(turn === "w" ? { status, white_ms: 0, pgn } : { status, black_ms: 0, pgn }).eq("id",gameId).eq("status","active");
      const { data: saved, error: saveError } = await update.select("id,status,pgn").maybeSingle();
      if (saveError) return reply({ error: saveError.message },400);
      if (!saved) return reply({ error: "The game changed. Refresh and try again." },409);
      const lichessImports = await importCompletedGame(serverClient, { ...saved, white_player: game.white_player, black_player: game.black_player });
      return reply({ game: saved, timeout: true, lichess_imports: lichessImports });
    }

    let patch: Record<string, unknown>;
    if (action === "resign") {
      const status = isWhite ? "black_won" : "white_won";
      patch = { status, draw_offered_by: null, pgn: pgnWithResult(game.pgn, status) };
    } else if (action === "offer_draw") {
      if (game.draw_offered_by && game.draw_offered_by !== user.id) patch = { status: "draw", draw_offered_by: null, pgn: pgnWithResult(game.pgn, "draw") };
      else patch = { draw_offered_by: user.id };
    } else if (action === "accept_draw") {
      if (!game.draw_offered_by || game.draw_offered_by === user.id) return reply({ error: "There is no draw offer from your opponent." },409);
      patch = { status: "draw", draw_offered_by: null, pgn: pgnWithResult(game.pgn, "draw") };
    } else {
      if (game.draw_offered_by !== (isWhite ? game.black_player : game.white_player)) return reply({ error: "There is no opponent draw offer to decline." },409);
      patch = { draw_offered_by: null };
    }
    let update = serverClient.from("games").update(patch).eq("id",gameId).eq("status","active");
    if (action === "accept_draw" || action === "decline_draw") update = update.eq("draw_offered_by",game.draw_offered_by);
    const { data: saved, error: saveError } = await update.select("id,status,draw_offered_by,pgn").maybeSingle();
    if (saveError) return reply({ error: saveError.message },400);
    if (!saved) return reply({ error: "The game changed. Refresh and try again." },409);
    const lichessImports = saved.status === "active" ? [] : await importCompletedGame(serverClient, {
      ...saved, white_player: game.white_player, black_player: game.black_player,
    });
    return reply({ game: saved, lichess_imports: lichessImports });
  } catch (error) { return reply({ error: error instanceof Error ? error.message : "Could not process game action." },400); }
});