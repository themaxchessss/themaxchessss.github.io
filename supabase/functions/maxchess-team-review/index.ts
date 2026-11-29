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
  const respond = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
  if (req.method !== "POST") return respond({ error: "Use POST." }, 405);
  const origin = req.headers.get("origin");
  if (origin && origin !== "https://themaxchessss.github.io") return respond({ error: "This site is not allowed." }, 403);
  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.toLowerCase().startsWith("bearer ") ? authHeader.slice(7).trim() : authHeader.trim();
    if (!token) return respond({ error: "Please sign in first." }, 401);
    const url = Deno.env.get("SUPABASE_URL") || "";
    const anon = Deno.env.get("SUPABASE_ANON_KEY") || "";
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!url || !anon || !serviceKey) return respond({ error: "The secure review service is not fully configured yet." }, 503);
    const who = await fetch(url + "/auth/v1/user", { headers: { apikey: anon, Authorization: "Bearer " + token } });
    if (!who.ok) return respond({ error: "Your sign-in session expired. Sign in again." }, 401);
    const user = await who.json();
    if (!user?.id) return respond({ error: "Please sign in first." }, 401);
    const input = await req.json();
    const adminHeaders = { apikey: serviceKey, Authorization: "Bearer " + serviceKey, "Content-Type": "application/json" };
    if (user.id === OWNER_ID) {
      if (input.action === "list") {
        const q = await fetch(url + "/rest/v1/team_applications?status=in.(pending_ai,needs_review)&select=id,applicant_name,role,chess_profile,motivation,status,created_at&order=created_at.asc&limit=100", { headers: adminHeaders });
        if (!q.ok) return respond({ error: "Could not load the owner review queue." }, 500);
        return respond({ applications: await q.json() });
      }
      if (input.action === "decide") {
        const id = typeof input.applicationId === "string" ? input.applicationId : "";
        const decision = input.decision;
        if (!/^[0-9a-f-]{36}$/i.test(id) || !["approved", "declined", "needs_review"].includes(decision)) return respond({ error: "Invalid review decision." }, 400);
        const q = await fetch(url + "/rest/v1/team_applications?id=eq." + encodeURIComponent(id) + "&select=id", { headers: adminHeaders });
        if (!q.ok) return respond({ error: "Could not find that application." }, 500);
        const rows = await q.json();
        if (!rows.length) return respond({ error: "Application not found." }, 404);
        const update = await fetch(url + "/rest/v1/team_applications?id=eq." + encodeURIComponent(id), {
          method: "PATCH", headers: { ...adminHeaders, Prefer: "return=minimal" },
          body: JSON.stringify({ status: decision, ai_reason: decision === "approved" ? "Approved by the MaxChess owner." : decision === "declined" ? "Reviewed by the MaxChess owner." : "Held for another owner review.", reviewed_at: new Date().toISOString() })
        });
        if (!update.ok) return respond({ error: "Could not save the review decision." }, 500);
        return respond({ status: decision });
      }
      return respond({ error: "Unknown owner action." }, 400);
    }
    const applicationId = typeof input.applicationId === "string" ? input.applicationId : "";
    if (!/^[0-9a-f-]{36}$/i.test(applicationId)) return respond({ error: "Invalid application." }, 400);
    const filter = "?id=eq." + encodeURIComponent(applicationId) + "&user_id=eq." + encodeURIComponent(user.id);
    const rowResponse = await fetch(url + "/rest/v1/team_applications" + filter + "&select=id,user_id,status", { headers: adminHeaders });
    if (!rowResponse.ok) return respond({ error: "Could not load your application." }, 500);
    const rows = await rowResponse.json();
    const app = rows?.[0];
    if (!app) return respond({ error: "Application not found." }, 404);
    if (app.status !== "pending_ai" && app.status !== "needs_review") return respond({ status: app.status, reason: "This application has already been reviewed." });
    const saved = await fetch(url + "/rest/v1/team_applications" + filter, {
      method: "PATCH", headers: { ...adminHeaders, Prefer: "return=minimal" },
      body: JSON.stringify({ status: "needs_review", ai_reason: "Saved for manual review by the MaxChess owner. No paid AI service was used." })
    });
    if (!saved.ok) return respond({ error: "Your application is saved, but it could not be added to the review queue." }, 500);
    return respond({ status: "needs_review", reason: "Your application is saved for the MaxChess owner to review." });
  } catch (_) {
    return respond({ error: "Something went wrong. Your application remains saved." }, 500);
  }
});