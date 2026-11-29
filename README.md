# MaxChess

Free online chess: play a friend or a beginner computer, solve puzzles, learn the basics, analyze positions, and play online with an account.

**Play it:** https://themaxchessss.github.io/

## How it works

- `index.html` is the main website (plain HTML, CSS and JavaScript, using chess.js for the rules).
- Supporting pages include the MaxChess Community Hub, World Hub, Player Universe, Play Together, School Leagues, Achievements, Support, Tournament Broadcast, Tournament Desk, lessons, team workspace, and owner tools.
- Accounts, online games, friends, tournaments, community puzzles, awards, school classes and leagues, and newsletters use Supabase.
- Server-side logic is tracked in `supabase/functions/`; database changes are tracked in `supabase/migrations/`.
- Pushing to `main` deploys the website with GitHub Pages (`.github/workflows/pages.yml`).

## Server-side configuration and safety

- Never commit Supabase service-role keys, Resend keys, or other private credentials. Store them as Supabase Edge Function secrets.
- The owner-verification function reads `MAXCHESS_OWNER_EMAIL` and `MAXCHESS_OWNER_FROM` from Supabase Edge Function secrets; the public repository intentionally contains neither the owner address nor a private credential. `MAXCHESS_OWNER_FROM` must use a sender on a domain verified in Resend. The `onboarding@resend.dev` fallback is test-only and Resend restricts it to the Resend account email.
- The optional `maxchess-ai-answer` function is separate from core MaxChess and requires an external OpenAI API key, which may incur charges. Core MaxChess must not depend on it or enable paid AI features without explicit owner approval.
- Keep Row Level Security enabled and grant access only to the roles and users that need it.

## Project principles

- MaxChess remains free to play: no subscriptions, paywalls, or paid competitive advantages.
- Integrate features into the existing website rather than creating disconnected replacement sites.
- Preserve the MaxChess visual identity and avoid copying another chess site's branding or layout.
- Be clear about which features are live, in testing, planned, or unavailable.
