import { createClient } from "npm:@supabase/supabase-js@2.58.0";
import { Chess } from "npm:chess.js@1.4.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://themaxchessss.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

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
    const { data: tokenRow, error: tokenError } = await serverClient
      .from("lichess_oauth_tokens").select("access_token,lichess_username").eq("user_id", userId).maybeSingle();
    if (tokenError) {
      console.error("Could not read a Lichess connection for completed game:", tokenError.message);
      continue;
    }
    if (!tokenRow?.access_token) continue;
    const { data: existing, error: existingError } = await serverClient
      .from("lichess_game_imports").select("id").eq("user_id", userId).eq("game_id", game.id).maybeSingle();
    if (existingError) {
      console.error("Could not check Lichess import history:", existingError.message);
      continue;
    }
    if (existing) continue;

    try {
      const response = await fetch("https://lichess.org/api/import", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + tokenRow.access_token,
          "Content-Type": "application/x-www-form-urlencoded",
          "Accept": "application/json",
        },
        body: new URLSearchParams({ pgn: game.pgn }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || typeof result.url !== "string" || typeof result.id !== "string") {
        console.error("Lichess game import failed for " + tokenRow.lichess_username + " (HTTP " + response.status + ").");
        continue;
      }
      const { error: recordError } = await serverClient.from("lichess_game_imports").insert({
        user_id: userId,
        game_id: game.id,
        lichess_game_id: result.id,
        lichess_url: result.url,
      });
      if (recordError) {
        console.error("Could not record Lichess import:", recordError.message);
        continue;
      }
      imported.push({ username: tokenRow.lichess_username, url: result.url });
    } catch (error) {
      console.error("Lichess import request failed:", error instanceof Error ? error.message : "unknown error");
    }
  }
  return imported;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return reply({ error: "Sign in first." }, 401);
  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ?? "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  if (!supabaseUrl || !publicKey || !serviceKey) return reply({ error: "Server configuration is incomplete." }, 500);
  const userClient = createClient(supabaseUrl, publicKey, { global: { headers: { Authorization: authHeader } }, auth: { persistSession: false, autoRefreshToken: false } });
  const serverClient = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  try {
    const token = authHeader.slice(7);
    const { data: userData, error: userError } = await userClient.auth.getUser(token);
    const user = userData?.user;
    if (userError || !user) return reply({ error: "Your sign-in has expired. Please log in again." }, 401);
    const body = await req.json();
    const gameId = String(body?.game_id ?? ""), from = String(body?.from ?? ""), to = String(body?.to ?? "");
    const promotion = body?.promotion == null ? undefined : String(body.promotion).toLowerCase();
    const expectedFen = String(body?.expected_fen ?? "");
    if (!/^[0-9a-f-]{36}$/i.test(gameId) || !/^[a-h][1-8]$/.test(from) || !/^[a-h][1-8]$/.test(to) ||
        (promotion !== undefined && !["q","r","b","n"].includes(promotion)) || !expectedFen) return reply({ error: "The move request is incomplete or invalid." }, 400);

    const { data: row, error: readError } = await userClient.from("games")
      .select("id,white_player,black_player,fen,pgn,status,time_control,white_ms,black_ms,last_clock_at,draw_offered_by,updated_at,clock_press_pending,clock_press_player")
      .eq("id", gameId).maybeSingle();
    if (readError || !row) return reply({ error: "Game not found or you are not a player." }, 404);
    if (row.status !== "active") return reply({ error: "This game has already finished." }, 409);
    if (row.fen !== expectedFen) return reply({ error: "The board changed. Refreshing the latest position." }, 409);
    const isWhite = row.white_player === user.id, isBlack = row.black_player === user.id;
    if (!isWhite && !isBlack) return reply({ error: "You are not a player in this game." }, 403);
    const chess = new Chess(row.fen), expectedColor = chess.turn();
    if ((expectedColor === "w" && !isWhite) || (expectedColor === "b" && !isBlack)) return reply({ error: "It is not your turn." }, 403);

    const tc = String(row.time_control || "0+0").match(/^(\d+)\+(\d+)$/);
    const baseMs = tc ? Number(tc[1]) * 60000 : 0, incrementMs = tc ? Number(tc[2]) * 1000 : 0;
    let whiteMs = row.white_ms == null ? baseMs : Number(row.white_ms);
    let blackMs = row.black_ms == null ? baseMs : Number(row.black_ms);
    const now = Date.now();
    const missedClockPress = row.clock_press_pending === true && row.clock_press_player !== user.id;
    if (baseMs > 0) {
      const elapsed = Math.max(0, now - new Date(row.last_clock_at || row.updated_at).getTime());
      if (expectedColor === "w") whiteMs -= elapsed; else blackMs -= elapsed;
      if (missedClockPress) {
        if (expectedColor === "w") whiteMs += 20000; else blackMs += 20000;
      }
      if ((expectedColor === "w" ? whiteMs : blackMs) <= 0) {
        const timeoutStatus = expectedColor === "w" ? "black_won" : "white_won";
        const patch = expectedColor === "w" ? { status: timeoutStatus, white_ms: 0, black_ms: blackMs, last_clock_at: new Date(now).toISOString(), pgn: pgnWithResult(row.pgn, timeoutStatus) } : { status: timeoutStatus, black_ms: 0, white_ms: whiteMs, last_clock_at: new Date(now).toISOString(), pgn: pgnWithResult(row.pgn, timeoutStatus) };
        const { data: ended, error: endError } = await serverClient.from("games").update(patch).eq("id",gameId).eq("fen",expectedFen).eq("status","active").select("id,status,fen,pgn,white_ms,black_ms,last_clock_at").maybeSingle();
        if (endError) return reply({ error: endError.message }, 400);
        if (!ended) return reply({ error: "The game changed. Refresh the board." }, 409);
        const lichessImports = await importCompletedGame(serverClient, { ...ended, white_player: row.white_player, black_player: row.black_player });
        return reply({ game: ended, timeout: true, lichess_imports: lichessImports });
      }
    }

    let move;
    try { move = chess.move({ from, to, ...(promotion ? { promotion } : {}) }); } catch { move = null; }
    if (!move) return reply({ error: "That is not a legal chess move." }, 400);
    let status = "active";
    if (chess.isCheckmate()) status = chess.turn() === "w" ? "black_won" : "white_won";
    else if (chess.isDraw()) status = "draw";
    if (baseMs > 0) {
      if (expectedColor === "w") whiteMs += incrementMs; else blackMs += incrementMs;
    }
    const patch: Record<string, unknown> = {
      fen: chess.fen(), pgn: pgnWithResult(chess.pgn(), status), status,
      last_clock_at: new Date(now).toISOString(), draw_offered_by: null,
      clock_press_pending: status === "active", clock_press_player: status === "active" ? user.id : null,
    };
    if (baseMs > 0) { patch.white_ms = whiteMs; patch.black_ms = blackMs; }
    const { data: saved, error: saveError } = await serverClient.from("games").update(patch)
      .eq("id", gameId).eq("fen", expectedFen).eq("status", "active")
      .select("id,fen,pgn,status,updated_at,white_ms,black_ms,last_clock_at,draw_offered_by,clock_press_pending,clock_press_player").maybeSingle();
    if (saveError) return reply({ error: saveError.message }, 400);
    if (!saved) return reply({ error: "Another move was saved first. Refresh the board." }, 409);
    const lichessImports = status === "active" ? [] : await importCompletedGame(serverClient, {
      ...saved, white_player: row.white_player, black_player: row.black_player,
    });
    return reply({ game: saved, move: { san: move.san, from: move.from, to: move.to }, lichess_imports: lichessImports });
  } catch (error) {
    return reply({ error: error instanceof Error ? error.message : "Could not save the move." }, 400);
  }
});