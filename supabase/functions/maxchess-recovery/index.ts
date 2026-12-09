import { createClient } from "npm:@supabase/supabase-js@2.58.0";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
});
const validCode = (value: unknown) => typeof value === "string" && /^[a-f0-9]{48}$/i.test(value);
async function sha256(value: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(x => x.toString(16).padStart(2, "0")).join("");
}
function sameHex(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ error: "Use POST." }, 405);

  const url = Deno.env.get("SUPABASE_URL") || "";
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
  if (!url || !publicKey || !serviceKey) return reply({ error: "MaxChess recovery is not configured. Nothing was changed." }, 503);

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const body = await req.json().catch(() => ({}));
  const action = body?.action;

  if (action === "enroll") {
    const auth = req.headers.get("Authorization") || "";
    const token = auth.toLowerCase().startsWith("bearer ") ? auth.slice(7).trim() : "";
    if (!token) return reply({ error: "Sign in and verify your email before saving your recovery code." }, 401);
    if (!validCode(body?.code)) return reply({ error: "The recovery code format is invalid." }, 400);
    const userClient = createClient(url, publicKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data, error } = await userClient.auth.getUser(token);
    const user = data?.user;
    if (error || !user?.email) return reply({ error: "Your sign-in expired. Sign in again and retry." }, 401);
    const { data: existing, error: readError } = await admin.from("maxchess_recovery_codes")
      .select("code_salt,code_hash").eq("user_id", user.id).maybeSingle();
    if (readError) return reply({ error: "Could not check your recovery setup. Please try again." }, 500);
    if (existing) {
      const candidate = await sha256(existing.code_salt + ":" + body.code.toLowerCase());
      if (sameHex(candidate, existing.code_hash)) return reply({ ok: true, enrolled: true });
      return reply({ error: "A different recovery code is already saved for this account. Keep using that code." }, 409);
    }
    const salt = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, "0")).join("");
    const hash = await sha256(salt + ":" + body.code.toLowerCase());
    const { error: insertError } = await admin.from("maxchess_recovery_codes").insert({
      user_id: user.id, email: user.email.toLowerCase(), code_salt: salt, code_hash: hash,
    });
    if (insertError) return reply({ error: "Could not save your recovery code. Keep your copy and retry from your signed-in profile." }, 500);
    return reply({ ok: true, enrolled: true });
  }

  if (action === "reset") {
    const email = String(body?.email || "").trim().toLowerCase();
    const codeValue = String(body?.code || "").trim().toLowerCase();
    const newPassword = String(body?.newPassword || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !validCode(codeValue) || newPassword.length < 8 || newPassword.length > 128) {
      return reply({ error: "Enter your account email, the full recovery code, and a new password of at least 8 characters." }, 400);
    }
    const { data: record, error } = await admin.from("maxchess_recovery_codes")
      .select("user_id,code_salt,code_hash,failed_attempts,locked_until")
      .eq("email", email).maybeSingle();
    if (error || !record) return reply({ error: "Recovery could not be verified. Check the email and recovery code, then try again." }, 400);
    if (record.locked_until && new Date(record.locked_until).getTime() > Date.now()) {
      return reply({ error: "Too many attempts. Wait 15 minutes before trying again." }, 429);
    }
    const candidate = await sha256(record.code_salt + ":" + codeValue);
    if (!sameHex(candidate, record.code_hash)) {
      const attempts = Math.min(5, Number(record.failed_attempts || 0) + 1);
      const lockedUntil = attempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000).toISOString() : null;
      await admin.from("maxchess_recovery_codes").update({
        failed_attempts: attempts, locked_until: lockedUntil, updated_at: new Date().toISOString(),
      }).eq("user_id", record.user_id).eq("failed_attempts", Number(record.failed_attempts || 0));
      return reply({ error: attempts >= 5 ? "Too many attempts. Wait 15 minutes before trying again." : "Recovery could not be verified. Check the email and recovery code, then try again." }, attempts >= 5 ? 429 : 400);
    }
    const { error: updateError } = await admin.auth.admin.updateUserById(record.user_id, { password: newPassword });
    if (updateError) return reply({ error: "MaxChess could not update the password. Please try again." }, 500);
    await admin.from("maxchess_recovery_codes").update({
      failed_attempts: 0, locked_until: null, updated_at: new Date().toISOString(),
    }).eq("user_id", record.user_id);
    return reply({ ok: true, reset: true, message: "Your MaxChess password has been updated. You can now sign in." });
  }

  return reply({ error: "Unknown recovery action." }, 400);
});