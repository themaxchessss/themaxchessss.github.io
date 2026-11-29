// Public-repository source. Configure MAXCHESS_OWNER_EMAIL as a Supabase Edge Function secret before deploying.
import { createClient } from "npm:@supabase/supabase-js@2";

const SITE = "https://themaxchessss.github.io";
const REDIRECT = SITE + "/maxchess-community-hub.html";
const OWNER_ID = "f686e7f3-45ee-47bd-9279-c835b088744b";
const OWNER_EMAIL = Deno.env.get("MAXCHESS_OWNER_EMAIL") || "";
const OWNER_EMAIL_FROM = Deno.env.get("MAXCHESS_OWNER_FROM") || "MaxChess <onboarding@resend.dev>";
const cors = {
  "Access-Control-Allow-Origin": SITE,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
const enc = new TextEncoder();
function hex(bytes: Uint8Array) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function randomHex(length: number) {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return hex(bytes);
}
function sixDigitCode() {
  const max = 0x100000000;
  const limit = Math.floor(max / 1_000_000) * 1_000_000;
  const value = new Uint32Array(1);
  do { crypto.getRandomValues(value); } while (value[0] >= limit);
  return String(value[0] % 1_000_000).padStart(6, "0");
}
async function codeDigest(secret: string, salt: string, challengeId: string, code: string) {
  const key = await crypto.subtle.importKey(
    "raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode([OWNER_ID, challengeId, salt, code].join(":")));
  return hex(new Uint8Array(signature));
}
function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function sendOwnerCode(apiKey: string, code: string) {
  if (!OWNER_EMAIL) throw new Error("Owner email is not configured. Add MAXCHESS_OWNER_EMAIL to the function secrets.");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: OWNER_EMAIL_FROM,
      to: [OWNER_EMAIL],
      subject: "Your MaxChess owner verification code",
      text: "Your MaxChess owner verification code is " + code + ". It expires in 5 minutes. If you did not request this, ignore this email.",
      html: "<div style=\"font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px;color:#172033\"><h2>MaxChess owner verification</h2><p>Your one-time verification code is:</p><p style=\"font-size:32px;font-weight:700;letter-spacing:8px\">" + code + "</p><p>This code expires in 5 minutes. MaxChess will never ask you to share this code in chat.</p><p>If you did not request this, you can ignore this email.</p></div>",
    }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Resend rejected owner verification email:", response.status, data?.name || data?.message || "provider error");
    throw new Error(response.status === 403
      ? "Resend did not authorize delivery to the owner email. Verify your sender domain or recipient in Resend."
      : "The email provider could not send the verification code. Check the Resend setup and try again.");
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.headers.get("origin") !== SITE) return reply({ error: "This verification must start on MaxChess." }, 403);
  if (req.method !== "POST") return reply({ error: "Use POST for owner verification." }, 405);

  try {
    const authorization = req.headers.get("Authorization") || "";
    const jwt = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!jwt) return reply({ error: "Sign in to your MaxChess owner account first." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL") || "";
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
    if (!supabaseUrl || !anonKey || !serviceRoleKey) {
      return reply({ error: "Owner verification is temporarily unavailable. Check the server configuration." }, 503);
    }

    const auth = createClient(supabaseUrl, anonKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const { data: authData, error: authError } = await auth.auth.getUser(jwt);
    if (authError || authData.user?.id !== OWNER_ID) {
      return reply({ error: "This MaxChess account is not the registered owner account. Sign in to the owner account first." }, 403);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
    const body = await req.json().catch(() => ({}));

    if (body.action === "verify_email") {
      const challengeId = typeof body.challenge_id === "string" ? body.challenge_id : "";
      const emailCode = typeof body.email_code === "string" ? body.email_code.trim() : "";
      if (!/^[0-9a-f-]{36}$/i.test(challengeId) || !/^\d{6}$/.test(emailCode)) {
        return reply({ error: "Enter the six-digit code from your email." }, 400);
      }
      const { data: challenge, error: readError } = await admin
        .from("owner_email_challenges")
        .select("challenge_id,code_hash,code_salt,lichess_username,expires_at,attempts,consumed_at")
        .eq("owner_id", OWNER_ID)
        .eq("challenge_id", challengeId)
        .maybeSingle();
      if (readError || !challenge) return reply({ error: "That verification code is no longer valid. Start again with Lichess." }, 400);
      if (challenge.consumed_at) return reply({ error: "That code has already been used. Start verification again." }, 400);
      if (Date.now() > Date.parse(challenge.expires_at)) return reply({ error: "That code has expired. Start verification again." }, 400);
      if (challenge.attempts >= 5) return reply({ error: "Too many incorrect attempts. Start verification again." }, 429);

      const suppliedHash = await codeDigest(serviceRoleKey, challenge.code_salt, challenge.challenge_id, emailCode);
      if (!constantTimeEqual(suppliedHash, challenge.code_hash)) {
        await admin.from("owner_email_challenges")
          .update({ attempts: challenge.attempts + 1 })
          .eq("owner_id", OWNER_ID).eq("challenge_id", challengeId).is("consumed_at", null);
        return reply({ error: "That code is incorrect. Check the email and try again." }, 401);
      }

      const { data: consumedRows, error: consumeError } = await admin.from("owner_email_challenges")
        .update({ consumed_at: new Date().toISOString() })
        .eq("owner_id", OWNER_ID).eq("challenge_id", challengeId).is("consumed_at", null)
        .select("challenge_id");
      if (consumeError) return reply({ error: "Could not finish verification. Please try again." }, 500);
      if (!consumedRows?.length) return reply({ error: "That code has already been used. Start verification again." }, 400);
      return reply({ verified: true, lichess_username: challenge.lichess_username, email_verified: true });
    }

    const code = typeof body.code === "string" ? body.code : "";
    const verifier = typeof body.code_verifier === "string" ? body.code_verifier : "";
    const redirectUri = typeof body.redirect_uri === "string" ? body.redirect_uri : "";
    if (!code || verifier.length < 43 || verifier.length > 128 || redirectUri !== REDIRECT) {
      return reply({ error: "The Lichess verification response is incomplete. Start again from MaxChess." }, 400);
    }

    const tokenResponse = await fetch("https://lichess.org/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json", "User-Agent": "MaxChess (https://themaxchessss.github.io)" },
      body: new URLSearchParams({ grant_type: "authorization_code", code, code_verifier: verifier, redirect_uri: redirectUri, client_id: SITE }),
    });
    const tokenData = await tokenResponse.json().catch(() => ({}));
    if (!tokenResponse.ok || typeof tokenData.access_token !== "string") {
      return reply({ error: "Lichess could not confirm this authorization. Please try again." }, 401);
    }

    const accountResponse = await fetch("https://lichess.org/api/account", {
      headers: { "Authorization": "Bearer " + tokenData.access_token, "Accept": "application/json", "User-Agent": "MaxChess (https://themaxchessss.github.io)" },
    });
    const account = await accountResponse.json().catch(() => ({}));
    if (!accountResponse.ok || typeof account.id !== "string" || typeof account.username !== "string") {
      return reply({ error: "Lichess did not return a verified account profile." }, 401);
    }
    if (account.username.toLowerCase() !== "lionsmb36") {
      return reply({ verified: false, lichess_username: account.username, error: "Lichess confirmed @" + account.username + ", not @lionsmb36. Owner access remains locked." }, 403);
    }

    const resendKey = Deno.env.get("RESEND_API_KEY") || "";
    if (!resendKey) return reply({ error: "Email delivery is not configured. Add the RESEND_API_KEY secret in Supabase." }, 503);

    const { data: previous, error: previousError } = await admin
      .from("owner_email_challenges").select("last_sent_at").eq("owner_id", OWNER_ID).maybeSingle();
    if (previousError) return reply({ error: "Could not prepare email verification. Please try again." }, 500);
    if (previous?.last_sent_at && Date.now() - Date.parse(previous.last_sent_at) < 60_000) {
      return reply({ error: "For security, wait 60 seconds before requesting another code." }, 429);
    }

    const challengeId = crypto.randomUUID();
    const salt = randomHex(16);
    const oneTimeCode = sixDigitCode();
    const digest = await codeDigest(serviceRoleKey, salt, challengeId, oneTimeCode);
    const now = new Date();
    const { error: saveError } = await admin.from("owner_email_challenges").upsert({
      owner_id: OWNER_ID,
      challenge_id: challengeId,
      code_hash: digest,
      code_salt: salt,
      lichess_username: account.username,
      created_at: now.toISOString(),
      last_sent_at: now.toISOString(),
      expires_at: new Date(now.getTime() + 5 * 60_000).toISOString(),
      attempts: 0,
      consumed_at: null,
    }, { onConflict: "owner_id" });
    if (saveError) return reply({ error: "Could not prepare the verification code. Please try again." }, 500);

    try {
      await sendOwnerCode(resendKey, oneTimeCode);
    } catch (emailError) {
      await admin.from("owner_email_challenges").delete().eq("owner_id", OWNER_ID).eq("challenge_id", challengeId);
      throw emailError;
    }

    return reply({ email_required: true, challenge_id: challengeId, expires_in_seconds: 300, message: "A six-digit code was sent to the registered owner email." });
  } catch (error) {
    console.error("MaxChess owner verification failed:", error instanceof Error ? error.message : "unknown error");
    return reply({ error: error instanceof Error ? error.message : "Owner verification failed. Please try again." }, 500);
  }
});