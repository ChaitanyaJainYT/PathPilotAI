# PathPilot AI

Autonomous multi-modal travel routing & agentic booking engine.

See [PathPilot_AI_Technical_Specification.md](./PathPilot_AI_Technical_Specification.md) for the full architecture,
and [learnings/environment-setup-guide.md](./learnings/environment-setup-guide.md) for the step-by-step
setup walkthrough.

## Current state: infrastructure ready, website blank

The **environment is fully set up** (see "Local Setup" below) but **all application code has been
removed** so the website can be built from scratch:

- `frontend/index.html` — a blank HTML page, your starting point for the UI
- `backend/` — empty of code (only Python setup remains: `requirements.txt` + `.venv`)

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

### 3. Preview the blank UI

The blank `index.html` doesn't need npm/Vite. Serve the folder with a simple static server
(Python is enough) so it loads over HTTP:

```bash
cd frontend
python -m http.server 5173
```

Or just double-click `index.html` to open it directly in a browser.

## Tech Stack (target, from the spec)

| Layer | Tool |
| :--- | :--- |
| Frontend | React (Vite) + Tailwind CSS — to be scaffolded |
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
- **Phase 4 (UI + live handoff):** blank slate — build it up

## Safety Guardrails (Technical Spec §5.2)

- Hard freeze on payment fields (`cvv`, `card_number`, `expiry`, `input[type="password"]`)
- Zero payment-credential ingestion anywhere in the system
- Isolated browser contexts, purged on session end