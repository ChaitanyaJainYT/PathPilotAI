# PathPilot AI

Autonomous multi-modal travel routing & agentic booking engine.

See [PathPilot_AI_Technical_Specification.md](./PathPilot_AI_Technical_Specification.md) for the full architecture,
and [learnings/environment-setup-guide.md](./learnings/environment-setup-guide.md) for the step-by-step
setup walkthrough.

## Current state: infrastructure ready, website being built

- **Infrastructure:** fully set up and running (see table below)
- **Frontend:** Next.js (React + Tailwind + TypeScript) scaffolded at `frontend/` — dev server on
  **port 3000**, `/api/*` proxied to the FastAPI backend
- **Backend:** no app code yet (Python setup kept: `requirements.txt` + `.venv`)

## Infrastructure (kept and working)

| Service | Where | How to check |
| :--- | :--- | :--- |
| Postgres | `localhost:5432` | `docker compose ps` |
| Redis | `localhost:6379` | `docker compose ps` |
| Temporal | `localhost:7233` | `docker compose ps` |
| Temporal UI | `localhost:8080` | browser → workflow dashboard |

Start it (in Ubuntu/WSL): `docker compose up -d`

## Local Setup

### 1. Environment config

```bash
cp .env.example .env
# then edit .env: add GROQ_API_KEY and DUFFEL_API_KEY
```

### 2. Python environment (backend)

Already installed at `backend/.venv`. To recreate later:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows (source .venv/bin/activate on macOS/Linux)
pip install -r requirements.txt
```

### 3. Frontend (Next.js)

Dependencies were installed during scaffolding. Start the dev server:

```bash
cd frontend
npm run dev
```

Open http://localhost:3000. Requests to `/api/*` from the UI are proxied to the FastAPI backend
on port 8000 (configured in `frontend/next.config.ts` → `rewrites`).

## Tech Stack (target, from the spec)

| Layer | Tool |
| :--- | :--- |
| Frontend | Next.js (React + Tailwind + TypeScript) — scaffolded, building |
| API Gateway | FastAPI (Python 3.11+) — to be scaffolded |
| Workflows | Temporal.io (self-hosted via Docker) — infra ready |
| Graph routing | NetworkX |
| Flights | Duffel API (sandbox) |
| Cache | Redis (local) — running |
| Database | Postgres (local) — running |
| Agentic automation | Browser-Use + Groq LLM + Playwright — deps in requirements.txt |

## Roadmap Status

- **Infra:** Docker/WSL2 stack running — ✅ done
- **Phase 1 (Graph engine):** to be rebuilt from scratch
- **Phase 2 (Temporal workflows):** infra in compose; workflow code pending
- **Phase 3 (Agentic automation):** browser-use/playwright in requirements; integration pending
- **Phase 4 (UI + live handoff):** Next.js starter page — build it up

## Safety Guardrails (Technical Spec §5.2)

- Hard freeze on payment fields (`cvv`, `card_number`, `expiry`, `input[type="password"]`)
- Zero payment-credential ingestion anywhere in the system
- Isolated browser contexts, purged on session end