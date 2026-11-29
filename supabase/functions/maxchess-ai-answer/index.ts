const corsHeaders = {
  "Access-Control-Allow-Origin": "https://themaxchessss.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const origin = req.headers.get("origin");
  if (origin && origin !== "https://themaxchessss.github.io") {
    return new Response(JSON.stringify({ error: "This site is not allowed." }), {
      status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Use POST." }), {
      status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const authHeader = req.headers.get("Authorization") || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    if (!token) throw new Error("Please sign in to use MaxChess AI.");

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    let anonKey = Deno.env.get("SUPABASE_ANON_KEY") || "";
    if (!anonKey) {
      try { anonKey = JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS") || "{}").default || ""; } catch (_) {}
    }
    const openAiKey = Deno.env.get("OPENAI_API_KEY");
    if (!supabaseUrl || !anonKey) throw new Error("AI service setup is incomplete. Please try again later.");
    if (!openAiKey) {
      return new Response(JSON.stringify({ error: "MaxChess AI is built, but it needs an OpenAI API key before it can answer. Add OPENAI_API_KEY in Supabase → Edge Functions → Secrets. AI provider usage may cost money." }), {
        status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userCheck = await fetch(`${supabaseUrl}/auth/v1/user`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${token}` },
    });
    if (!userCheck.ok) throw new Error("Your sign-in session is not valid. Please sign in again.");
    const user = await userCheck.json();
    if (!user?.id) throw new Error("Please sign in to use MaxChess AI.");

    const body = await req.json();
    const question = typeof body.question === "string" ? body.question.trim() : "";
    if (!question || question.length > 1200) throw new Error("Enter a chess question under 1,200 characters.");

    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${openAiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.4,
        max_tokens: 500,
        messages: [
          { role: "system", content: "You are MaxChess AI, a friendly, safe chess tutor for a general audience including children. Answer chess questions clearly and accurately. Explain rules and tactics step by step when useful. Keep answers concise. If a question is not about chess, politely guide the user back to chess. Never ask for personal information." },
          { role: "user", content: question },
        ],
      }),
    });
    const result = await aiResponse.json();
    if (!aiResponse.ok) {
      console.error("OpenAI request failed", aiResponse.status, result?.error?.type || "provider_error");
      throw new Error("The AI could not answer just now. Please try again later.");
    }
    const answer = result.choices?.[0]?.message?.content?.trim();
    if (!answer) throw new Error("The AI returned an empty answer. Please try again.");
    return new Response(JSON.stringify({ answer }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    return new Response(JSON.stringify({ error: message }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});