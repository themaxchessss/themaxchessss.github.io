import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://themaxchessss.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

const OWNER_ID = "f686e7f3-45ee-47bd-9279-c835b088744b";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const headers = { ...corsHeaders, "Content-Type": "application/json" };
  const respond = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers });

  if (req.method !== "POST") return respond({ error: "Use POST." }, 405);
  const origin = req.headers.get("origin");
  if (origin && origin !== "https://themaxchessss.github.io") return respond({ error: "This site is not allowed." }, 403);

  try {
    const authorization = req.headers.get("Authorization") || "";
    const token = authorization.toLowerCase().startsWith("bearer ")
      ? authorization.slice(7).trim()
      : "";
    if (!token) return respond({ error: "Please sign in as the MaxChess owner first." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return respond({ error: "The newsletter publishing service is not configured." }, 503);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      global: { headers: { Authorization: "Bearer " + token } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: userData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !userData.user) return respond({ error: "Your sign-in expired. Sign in again." }, 401);
    if (userData.user.id !== OWNER_ID) return respond({ error: "Only the MaxChess owner can publish newsletters." }, 403);

    const input = await req.json();
    const edition = typeof input.edition === "string" ? input.edition.trim().slice(0, 80) : "";
    const html = typeof input.html === "string" ? input.html : "";
    if (!edition || html.length < 100 || html.length > 200000 || !/^<!doctype html>/i.test(html.trim())) {
      return respond({ error: "The newsletter content is empty or invalid." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error: saveError } = await admin.from("maxchess_newsletter").upsert({
      id: "latest",
      edition,
      html,
      published_by: userData.user.id,
      published_at: new Date().toISOString(),
    }, { onConflict: "id" });

    if (saveError) {
      return respond({ error: "The newsletter could not be saved. Please try again." }, 500);
    }
    return respond({
      published: true,
      edition,
      published_at: new Date().toISOString(),
      url: "https://themaxchessss.github.io/newsletter.html",
    });
  } catch (_error) {
    return respond({ error: "Publishing failed unexpectedly. Your draft has not been published." }, 500);
  }
});