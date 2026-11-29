import { createClient } from "npm:@supabase/supabase-js@2.58.0";

const html = (title: string, message: string, status = 200) => new Response(
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · MaxChess</title><body style="margin:0;background:#161512;color:#eee;font:17px/1.6 system-ui;padding:32px 18px"><main style="max-width:560px;margin:8vh auto;background:#262421;padding:28px;border-radius:12px"><h1>${title}</h1><p>${message}</p><p><a style="color:#85b23d" href="https://themaxchessss.github.io/">Return to MaxChess</a></p></main></body></html>`,
  { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
);
async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method !== "GET") return html("Invalid request", "Open the undo link from your MaxChess email.", 405);
  const token = new URL(req.url).searchParams.get("token") || "";
  if (!/^[a-f0-9]{64}$/.test(token)) return html("Invalid undo link", "This link is not valid. If you still have time, sign in and contact MaxChess support.", 400);

  const url = Deno.env.get("SUPABASE_URL") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!url || !serviceKey) return html("Temporarily unavailable", "MaxChess could not check this link right now. Please try again later.", 503);
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  try {
    const hash = await sha256(token);
    const { data: request, error } = await admin.from("maxchess_account_deletion_requests")
      .select("user_id, expires_at").eq("token_hash", hash).maybeSingle();
    if (error) throw error;
    if (!request || new Date(request.expires_at).getTime() <= Date.now()) {
      return html("Undo link expired", "This undo link has expired or has already been used. The seven-day period may have ended.");
    }
    const { error: restoreError } = await admin.auth.admin.updateUserById(request.user_id, { ban_duration: "none" });
    if (restoreError) throw restoreError;
    const { error: removeError } = await admin.from("maxchess_account_deletion_requests").delete()
      .eq("user_id", request.user_id).eq("token_hash", hash);
    if (removeError) throw removeError;
    return html("Account deletion cancelled", "Your MaxChess account has been restored. Your sign-in is available again. You can return to MaxChess and sign in.");
  } catch (error) {
    console.error("Undo account deletion failed:", error);
    return html("Could not restore account", "MaxChess could not restore the account automatically. Please contact MaxChess support before the seven-day deadline.", 500);
  }
});