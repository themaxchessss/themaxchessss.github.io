import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = "https://themaxchessss.github.io";
const OWNER_ID = "f686e7f3-45ee-47bd-9279-c835b088744b";
const ITERATIONS = 310000;
const cors = {
  "Access-Control-Allow-Origin": SITE,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
});
const enc = new TextEncoder();
const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (value: string) => new Uint8Array(value.match(/.{2}/g)?.map((b) => parseInt(b, 16)) || []);
const randomSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
async function passwordHash(password: string, saltHex: string, iterations: number) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: fromHex(saltHex), iterations, hash: "SHA-256" }, key, 256);
  return hex(new Uint8Array(bits));
}
function sameHex(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function validSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9][a-z0-9-]{0,47}$/.test(value) && value !== "site-wide";
}
async function userFromRequest(req: Request, url: string, publicKey: string) {
  const header = req.headers.get("Authorization") || "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token) return null;
  const userClient = createClient(url, publicKey, {
    global: { headers: { Authorization: "Bearer " + token } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await userClient.auth.getUser(token);
  return !error && data.user ? data.user : null;
}


async function getUnlockedArea(admin: any, slug: unknown, password: unknown) {
  if (typeof slug !== "string" || !/^[a-z0-9][a-z0-9-]{0,47}$/.test(slug) ||
      typeof password !== "string" || password.length < 1 || password.length > 128) return null;
  const { data: area, error } = await admin.from("maxchess_private_areas")
    .select("id,slug,title,created_by,password_salt,password_hash,password_iterations,enabled,failed_attempts,locked_until")
    .eq("slug", slug).maybeSingle();
  if (error || !area || !area.enabled) return null;
  if (area.locked_until && Date.parse(area.locked_until) > Date.now()) return null;
  const supplied = await passwordHash(password, area.password_salt, area.password_iterations);
  if (!sameHex(supplied, area.password_hash)) {
    const attempts = Math.min(8, Number(area.failed_attempts || 0) + 1);
    await admin.from("maxchess_private_areas").update({
      failed_attempts: attempts,
      locked_until: attempts >= 8 ? new Date(Date.now() + 15 * 60_000).toISOString() : null,
      updated_at: new Date().toISOString(),
    }).eq("id", area.id);
    return null;
  }
  await admin.from("maxchess_private_areas").update({ failed_attempts: 0, locked_until: null }).eq("id", area.id);
  return area;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.headers.get("origin") !== SITE) return reply({ error: "Start this action from MaxChess." }, 403);
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);

  const url = Deno.env.get("SUPABASE_URL") || "";
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!url || !publicKey || !serviceKey) return reply({ error: "Private areas are not configured on the server." }, 503);
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const rawBody = await req.text();
  if (new TextEncoder().encode(rawBody).byteLength > 100_000) {
    return reply({ error: "This request is too large." }, 413);
  }
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return reply({ error: "The request must contain valid JSON." }, 400);
  }
  const action = typeof body?.action === "string" ? body.action : "";

  try {
    if (action === "status") {
      const { data, error } = await admin.from("maxchess_private_areas")
        .select("enabled").eq("slug", "site-wide").maybeSingle();
      if (error) return reply({ error: "Could not check the site entrance setting." }, 500);
      return reply({ site_gate_enabled: !!data?.enabled });
    }

    if (action === "unlock") {
      const slug = body?.slug === "site-wide" ? "site-wide" : body?.slug;
      const password = typeof body?.password === "string" ? body.password : "";
      if (typeof slug !== "string" || !/^[a-z0-9][a-z0-9-]{0,47}$/.test(slug) || password.length < 1 || password.length > 128) {
        return reply({ error: "Enter the area password." }, 400);
      }
      const { data: area, error } = await admin.from("maxchess_private_areas")
        .select("id,slug,title,content,password_salt,password_hash,password_iterations,enabled,failed_attempts,locked_until")
        .eq("slug", slug).maybeSingle();
      if (error || !area || !area.enabled) return reply({ error: "That private area is unavailable." }, 404);
      if (area.locked_until && Date.parse(area.locked_until) > Date.now()) {
        return reply({ error: "Too many attempts. Try again later." }, 429);
      }
      const supplied = await passwordHash(password, area.password_salt, area.password_iterations);
      if (!sameHex(supplied, area.password_hash)) {
        const attempts = Math.min(8, Number(area.failed_attempts || 0) + 1);
        const lockedUntil = attempts >= 8 ? new Date(Date.now() + 15 * 60_000).toISOString() : null;
        await admin.from("maxchess_private_areas").update({
          failed_attempts: attempts, locked_until: lockedUntil, updated_at: new Date().toISOString(),
        }).eq("id", area.id);
        return reply({ error: attempts >= 8 ? "Too many attempts. Try again in 15 minutes." : "That password is incorrect." }, attempts >= 8 ? 429 : 401);
      }
      await admin.from("maxchess_private_areas").update({ failed_attempts: 0, locked_until: null }).eq("id", area.id);
      if (slug === "site-wide") return reply({ unlocked: true });
      return reply({ unlocked: true, title: area.title, content: area.content });
    }


    if (action === "private_tournament_list") {
      const area = await getUnlockedArea(admin, body?.slug, body?.password);
      if (!area) return reply({ error: "Unlock this private area again to view its tournaments." }, 401);
      const { data: tournaments, error } = await admin.from("maxchess_private_tournaments")
        .select("id,name,description,time_control,starts_at,rounds_total,max_players,status,created_by,created_at")
        .eq("private_area_id", area.id).order("starts_at", { ascending: true });
      if (error) return reply({ error: "Could not load private tournaments." }, 500);
      const results = await Promise.all((tournaments || []).map(async (tournament: any) => {
        const { data: players, error: playersError } = await admin.from("maxchess_private_tournament_players")
          .select("user_id,username,joined_at").eq("tournament_id", tournament.id).order("joined_at", { ascending: true });
        if (playersError) throw playersError;
        return { ...tournament, players: players || [], player_count: players?.length || 0 };
      }));
      return reply({ tournaments: results });
    }

    const user = await userFromRequest(req, url, publicKey);
    if (!user) return reply({ error: "Sign in to your MaxChess account to manage your private areas." }, 401);
    const isOwner = user.id === OWNER_ID;

    if (action === "list") {
      const [{ data, error }, { data: gate, error: gateError }] = await Promise.all([
        admin.from("maxchess_private_areas").select("id,slug,title,content,enabled,updated_at").eq("created_by", user.id).neq("slug", "site-wide").order("updated_at", { ascending: false }),
        isOwner ? admin.from("maxchess_private_areas").select("enabled").eq("slug", "site-wide").maybeSingle() : Promise.resolve({ data: null, error: null }),
      ]);
      if (error || gateError) return reply({ error: "Could not load private areas." }, 500);
      return reply({ areas: data || [], site_gate_enabled: !!gate?.enabled });
    }

    if (action === "save") {
      const id = typeof body?.id === "string" ? body.id : "";
      const slug = body?.slug;
      const title = typeof body?.title === "string" ? body.title.trim() : "";
      const content = typeof body?.content === "string" ? body.content : "";
      const password = typeof body?.password === "string" ? body.password : "";
      if (!validSlug(slug) || title.length < 1 || title.length > 100 || content.length > 50000 || password.length > 128) {
        return reply({ error: "Check the area name, title, content length, and password." }, 400);
      }
      const payload: Record<string, unknown> = { slug, title, content, enabled: true, updated_at: new Date().toISOString() };
      if (password) {
        if (password.length < 8) return reply({ error: "Use a password with at least 8 characters." }, 400);
        const salt = randomSalt();
        payload.password_salt = salt;
        payload.password_hash = await passwordHash(password, salt, ITERATIONS);
        payload.password_iterations = ITERATIONS;
      }
      if (id) {
        const { data: existing, error: readError } = await admin.from("maxchess_private_areas")
          .select("id,slug").eq("id", id).eq("created_by", user.id).maybeSingle();
        if (readError || !existing || existing.slug === "site-wide") return reply({ error: "That private area could not be found." }, 404);
        const { error } = await admin.from("maxchess_private_areas").update(payload).eq("id", id).eq("created_by", user.id);
        if (error) { console.error("Private area update failed:", error.code || "unknown", error.message || ""); if (error.code === "23505") return reply({ error: "That short link is already used by another private area. Choose a different short link name." }, 409); return reply({ error: "The private area could not be updated. Please check the details and try again." }, 500); }
      } else {
        if (!password || password.length < 8) return reply({ error: "Choose a password of at least 8 characters for this new area." }, 400);
        payload.created_by = user.id;
        const { error } = await admin.from("maxchess_private_areas").insert(payload);
        if (error) { console.error("Private area insert failed:", error.code || "unknown", error.message || ""); if (error.code === "23505") return reply({ error: "That short link is already used by another private area. Choose a different short link name." }, 409); return reply({ error: "The private area could not be created. Please check the details and try again." }, 500); }
      }
      return reply({ saved: true });
    }

    if (action === "delete") {
      const id = typeof body?.id === "string" ? body.id : "";
      if (!id) return reply({ error: "Choose a private area to delete." }, 400);
      const { error } = await admin.from("maxchess_private_areas").delete().eq("id", id).eq("created_by", user.id).neq("slug", "site-wide");
      if (error) return reply({ error: "Could not delete this private area." }, 500);
      return reply({ deleted: true });
    }


    if (action === "private_tournament_create") {
      const area = await getUnlockedArea(admin, body?.slug, body?.password);
      if (!area) return reply({ error: "Unlock this private area again before creating a tournament." }, 401);
      if (area.created_by !== user.id) return reply({ error: "Only the owner of this private area can create its tournaments." }, 403);
      const name = typeof body?.name === "string" ? body.name.trim() : "";
      const description = typeof body?.description === "string" ? body.description.trim() : "";
      const timeControl = body?.time_control;
      const startsAt = typeof body?.starts_at === "string" ? new Date(body.starts_at) : new Date(NaN);
      const rounds = Number(body?.rounds_total);
      const maxPlayers = Number(body?.max_players);
      if (name.length < 3 || name.length > 70 || description.length > 500 ||
          !["0+0","1+0","3+0","5+0","10+0","15+10"].includes(timeControl) ||
          !Number.isFinite(startsAt.getTime()) || startsAt.getTime() < Date.now() - 60_000 ||
          !Number.isInteger(rounds) || rounds < 1 || rounds > 10 ||
          !Number.isInteger(maxPlayers) || maxPlayers < 2 || maxPlayers > 64) {
        return reply({ error: "Check the tournament name, start time, time control, rounds, and player limit." }, 400);
      }
      const { data, error } = await admin.from("maxchess_private_tournaments").insert({
        private_area_id: area.id, name, description, time_control: timeControl,
        starts_at: startsAt.toISOString(), rounds_total: rounds, max_players: maxPlayers, created_by: user.id
      }).select("id,name,description,time_control,starts_at,rounds_total,max_players,status,created_by,created_at").single();
      if (error) return reply({ error: "Could not create this private tournament." }, 500);
      return reply({ created: true, tournament: { ...data, players: [], player_count: 0 } });
    }

    if (action === "private_tournament_join" || action === "private_tournament_leave" || action === "private_tournament_cancel") {
      const area = await getUnlockedArea(admin, body?.slug, body?.password);
      if (!area) return reply({ error: "Unlock this private area again before changing tournament registration." }, 401);
      const tournamentId = typeof body?.tournament_id === "string" ? body.tournament_id : "";
      if (!tournamentId) return reply({ error: "Choose a tournament first." }, 400);
      const { data: tournament, error: tournamentError } = await admin.from("maxchess_private_tournaments")
        .select("id,private_area_id,created_by,starts_at,status,max_players")
        .eq("id", tournamentId).eq("private_area_id", area.id).maybeSingle();
      if (tournamentError || !tournament) return reply({ error: "That tournament was not found in this private area." }, 404);
      if (action === "private_tournament_cancel") {
        if (tournament.created_by !== user.id || area.created_by !== user.id) return reply({ error: "Only the tournament creator can cancel it." }, 403);
        if (tournament.status !== "upcoming") return reply({ error: "Only an upcoming tournament can be cancelled." }, 400);
        const { error } = await admin.from("maxchess_private_tournaments").update({ status: "cancelled" }).eq("id", tournamentId);
        if (error) return reply({ error: "Could not cancel this tournament." }, 500);
        return reply({ cancelled: true });
      }
      if (tournament.status !== "upcoming" || Date.parse(tournament.starts_at) <= Date.now()) {
        return reply({ error: "Registration is closed for this tournament." }, 400);
      }
      if (action === "private_tournament_leave") {
        const { error } = await admin.from("maxchess_private_tournament_players")
          .delete().eq("tournament_id", tournamentId).eq("user_id", user.id);
        if (error) return reply({ error: "Could not leave this tournament." }, 500);
        return reply({ left: true });
      }
      const { data: existing } = await admin.from("maxchess_private_tournament_players")
        .select("user_id").eq("tournament_id", tournamentId).eq("user_id", user.id).maybeSingle();
      if (existing) return reply({ joined: true, already_joined: true });
      const { count, error: countError } = await admin.from("maxchess_private_tournament_players")
        .select("user_id", { count: "exact", head: true }).eq("tournament_id", tournamentId);
      if (countError) return reply({ error: "Could not check tournament capacity." }, 500);
      if ((count || 0) >= tournament.max_players) return reply({ error: "This tournament is full." }, 409);
      const { data: profile } = await admin.from("profiles").select("username").eq("id", user.id).maybeSingle();
      const username = typeof profile?.username === "string" && profile.username.trim()
        ? profile.username.trim().slice(0, 30) : "MaxChess player";
      const { error } = await admin.from("maxchess_private_tournament_players")
        .insert({ tournament_id: tournamentId, user_id: user.id, username });
      if (error) return reply({ error: "Could not join this tournament. You may already be registered." }, 409);
      return reply({ joined: true });
    }

    if (action === "site_gate") {
      if (!isOwner) return reply({ error: "Only the MaxChess owner can change the whole-site entrance password." }, 403);
      const enabled = body?.enabled === true;
      const password = typeof body?.password === "string" ? body.password : "";
      const { data: existing, error: readError } = await admin.from("maxchess_private_areas")
        .select("id").eq("slug", "site-wide").maybeSingle();
      if (readError) return reply({ error: "Could not read the site entrance setting." }, 500);
      if (enabled && !existing && password.length < 8) return reply({ error: "Choose a site password with at least 8 characters." }, 400);
      if (password && password.length < 8) return reply({ error: "Use at least 8 characters for the site password." }, 400);
      const payload: Record<string, unknown> = { slug: "site-wide", title: "Site-wide entrance", content: "", enabled, updated_at: new Date().toISOString() };
      if (password) {
        const salt = randomSalt();
        payload.password_salt = salt;
        payload.password_hash = await passwordHash(password, salt, ITERATIONS);
        payload.password_iterations = ITERATIONS;
      }
      if (existing) {
        const { error } = await admin.from("maxchess_private_areas").update(payload).eq("id", existing.id);
        if (error) return reply({ error: "Could not update the site entrance setting." }, 500);
      } else {
        if (!password) return reply({ error: "Set a password before enabling the site entrance." }, 400);
        payload.created_by = user.id;
        const { error } = await admin.from("maxchess_private_areas").insert(payload);
        if (error) return reply({ error: "Could not enable the site entrance." }, 500);
      }
      return reply({ saved: true, site_gate_enabled: enabled });
    }

    return reply({ error: "Unknown private-area action." }, 400);
  } catch (error) {
    console.error("MaxChess private areas error:", error instanceof Error ? error.message : "unknown");
    return reply({ error: "The private-area request failed. Please try again." }, 500);
  }
});
