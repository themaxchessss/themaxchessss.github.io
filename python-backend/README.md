# MaxChess Python backend

This is the first real Python service for MaxChess. It uses FastAPI and
python-chess to validate FEN positions and legal moves.

## Current scope

- `GET /health` — service health.
- `POST /api/v1/chess/legal-moves` — legal moves in UCI and SAN notation.
- `POST /api/v1/chess/validate-move` — validate one move and return the new FEN.
- `GET /api/v1/chess/position?fen=...` — check, checkmate, stalemate and game-result status.

The API is stateless: it does not access Supabase, store player information,
or change online games. That is intentional. The existing live game flow
continues to use the authenticated Supabase Edge Functions until a Python
service is hosted, tested, and deliberately integrated.

## Run locally

Requires Python 3.11 or newer.

```bash
cd python-backend
python -m venv .venv
# macOS/Linux:
source .venv/bin/activate
# Windows:
# .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Open the interactive API documentation at http://127.0.0.1:8000/docs.

## Configuration

Set `MAXCHESS_ALLOWED_ORIGIN` to the exact frontend origin before hosting.
It defaults to `https://themaxchessss.github.io`. Multiple comma-separated
origins are supported. Do not put database passwords, Supabase service-role
keys, or other secrets in this repository.

## Tests

```bash
cd python-backend
pytest -q
```

## Hosting and live integration

GitHub Pages only serves static files; it does not run this Python service.
The API must be deployed to a Python-capable host before any browser page calls
it. The host must be free for the project, support HTTPS, and provide a stable
API URL. No hosting provider or paid plan has been selected or connected yet.

Do not replace the existing Supabase game functions with this service until
authentication, authorization, database access, concurrency, clocks, and
two-player end-to-end tests have been implemented and reviewed.
