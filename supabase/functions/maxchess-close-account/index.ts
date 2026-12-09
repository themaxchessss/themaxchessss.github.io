import { createClient } from "npm:@supabase/supabase-js@2.58.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type": "application/json" },
});
function validCode(value: unknown) { return typeof value === "string" && /^[a-f0-9]{48}$/i.test(value); }
function sameHex(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);
  const auth = req.headers.get("Authorization") || "";
  const token = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
  if (!token) return reply({ error: "Sign in first." }, 401);

  const url = Deno.env.get("SUPABASE_URL") || "";
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  const resendKey = Deno.env.get("RESEND_API_KEY") || "";
  const from = Deno.env.get("MAIL_FROM") || "";
  if (!url || !publicKey || !serviceKey) return reply({ error: "MaxChess account service is not configured. Nothing was changed." }, 500);
  if (!resendKey || !from) return reply({ error: "Undo emails are not configured yet. Your account was not scheduled for deletion. Please ask a parent or guardian to contact MaxChess support." }, 503);

  const userClient = createClient(url, publicKey, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  try {
    const { data, error } = await userClient.auth.getUser(token);
    const user = data?.user;
    if (error || !user) return reply({ error: "Your sign-in expired. Sign in again and retry." }, 401);
    const body = await req.json().catch(() => ({}));
    if (body?.confirm !== "DELETE") return reply({ error: "Type DELETE to confirm." }, 400);
    const recoveryCode = String(body?.recoveryCode || "").trim().toLowerCase();
    if (!validCode(recoveryCode)) return reply({ error: "Enter your separate MaxChess recovery code to continue." }, 400);
    const { data: recovery, error: recoveryReadError } = await admin.from("maxchess_recovery_codes")
      .select("code_salt,code_hash,failed_attempts,locked_until").eq("user_id", user.id).maybeSingle();
    if (recoveryReadError || !recovery) return reply({ error: "This account does not have a recovery code saved yet. Nothing was deleted." }, 403);
    if (recovery.locked_until && new Date(recovery.locked_until).getTime() > Date.now()) {
      return reply({ error: "Too many recovery-code attempts. Wait 15 minutes before trying again." }, 429);
    }
    const recoveryHash = await sha256(recovery.code_salt + ":" + recoveryCode);
    if (!sameHex(recoveryHash, recovery.code_hash)) {
      const attempts = Math.min(5, Number(recovery.failed_attempts || 0) + 1);
      const lockedUntil = attempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null;
      await admin.from("maxchess_recovery_codes").update({
        failed_attempts: attempts, locked_until: lockedUntil, updated_at: new Date().toISOString(),
      }).eq("user_id", user.id).eq("failed_attempts", Number(recovery.failed_attempts || 0));
      return reply({ error: attempts >= 5 ? "Too many recovery-code attempts. Wait 15 minutes before trying again." : "The recovery code is not correct. Nothing was deleted." }, attempts >= 5 ? 429 : 403);
    }
    await admin.from("maxchess_recovery_codes").update({
      failed_attempts: 0, locked_until: null, updated_at: new Date().toISOString(),
    }).eq("user_id", user.id);
    if (!user.email) return reply({ error: "This account has no email address, so MaxChess cannot send an undo link. Nothing was changed." }, 400);

    const raw = new Uint8Array(32);
    crypto.getRandomValues(raw);
    const undoToken = [...raw].map(x => x.toString(16).padStart(2, "0")).join("");
    const tokenHash = await sha256(undoToken);
    const requestedAt = new Date();
    const expiresAt = new Date(requestedAt.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString();

    const { error: saveError } = await admin.from("maxchess_account_deletion_requests").upsert({
      user_id: user.id, email: user.email, token_hash: tokenHash,
      requested_at: requestedAt.toISOString(), expires_at: expiresAt,
    }, { onConflict: "user_id" });
    if (saveError) throw new Error("Could not save the seven-day deletion request: " + saveError.message);

    const { error: banError } = await admin.auth.admin.updateUserById(user.id, { ban_duration: "168h" });
    if (banError) {
      await admin.from("maxchess_account_deletion_requests").delete().eq("user_id", user.id);
      throw new Error("Could not pause sign-in for the seven-day grace period: " + banError.message);
    }

    const undoUrl = url + "/functions/v1/maxchess-undo-account?token=" + encodeURIComponent(undoToken);
    let emailResponse: Response;
    try {
      emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [user.email],
          subject: "Undo your MaxChess account deletion",
          text: `You asked to delete your MaxChess account. It is scheduled for permanent deletion in 7 days.\n\nTo keep your account, open this link within 7 days:\n${undoUrl}\n\nIf you did not request this, use the link to cancel the deletion. If you do nothing, your account and associated MaxChess data will be permanently deleted after the seven-day period.\n\nMaxChess`,
          html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;line-height:1.6"><h2>Undo your MaxChess account deletion</h2><p>You asked to delete your MaxChess account. It is scheduled for permanent deletion in <strong>7 days</strong>.</p><p><a href="${undoUrl}" style="display:inline-block;padding:12px 18px;background:#629924;color:white;text-decoration:none;border-radius:6px">Undo account deletion</a></p><p>If you did not request this, use the link to cancel the deletion. If you do nothing, your account and associated MaxChess data will be permanently deleted after the seven-day period.</p><p>This link expires in 7 days and can only be used once.</p><p>MaxChess</p></div>`,
        }),
      });
    } catch {
      emailResponse = new Response("Email service unavailable", { status: 502 });
    }
    if (!emailResponse.ok) {
      await admin.auth.admin.updateUserById(user.id, { ban_duration: "none" });
      await admin.from("maxchess_account_deletion_requests").delete().eq("user_id", user.id);
      const details = await emailResponse.text().catch(() => "");
      return reply({ error: "MaxChess could not send the undo email, so your account was not scheduled for deletion. " + details.slice(0, 220) }, 502);
    }

    return reply({ ok: true, pending: true, emailed: true, expires_at: expiresAt });
  } catch (error) {
    return reply({ error: error instanceof Error ? error.message : "Could not schedule account deletion." }, 500);
  }
});