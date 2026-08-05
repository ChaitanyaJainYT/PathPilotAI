# PathPilot AI

Autonomous multi-modal travel routing & agentic booking engine.

See [PathPilot_AI_Technical_Specification.md](./PathPilot_AI_Technical_Specification.md) for the full architecture.

## Tech Stack

| Layer | Tool |
| :--- | :--- |
| Frontend | React (Vite) + Tailwind CSS |
| API Gateway | FastAPI (Python 3.11+) |
| Workflows | Temporal.io (self-hosted via Docker) |
| Graph routing | NetworkX |
| Flights | Duffel API (sandbox) |
| Cache | Redis (local) / Upstash (prod) |
| Database | Postgres (local) / Supabase (prod) |
| Agentic automation | Browser-Use + Groq LLM + Playwright |

## Prerequisites

- Python 3.11+ (tested on 3.12)
- Node.js v18+ and npm
- Docker Desktop (with WSL2 backend on Windows)
- Groq API key (https://console.groq.com/keys) — free tier
- Duffel sandbox key (https://app.duffel.com/test) — free tier

## Local Setup

### 1. Environment config

```bash
cp .env.example .env
# then edit .env: add GROQ_API_KEY and DUFFEL_API_KEY
```

### 2. Launch infrastructure (Temporal, Redis, Postgres)

```bash
docker compose up -d
```

Verify: Temporal UI at http://localhost:8080, Redis on 6379, Postgres on 5432.

### 3. Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows (source .venv/bin/activate on macOS/Linux)
pip install -r requirements.txt
# one-time: install Playwright browsers for agent automation (Phase 3)
python -m playwright install chromium
uvicorn main:app --reload --port 8000
```

API docs: http://localhost:8000/docs · Health: http://localhost:8000/health

### 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 — try route `DEL` → `MAA` with default weights (Phase 1 sample graph).

## Roadmap Status

- **Phase 1 (Graph engine):** in progress — sample graph + multi-objective Dijkstra implemented (`backend/app/graph/engine.py`)
- **Phase 2 (Temporal workflows):** infra in compose; workflow code pending
- **Phase 3 (Agentic automation):** browser-use/playwright in requirements; integration pending
- **Phase 4 (UI + live handoff):** dashboard shell + WebSocket stub in place

## Project Structure

```
backend/
  main.py                 # FastAPI entrypoint
  app/
    config.py             # env settings
    graph/                # NetworkX DAG + scoring (Phase 1)
    routers/              # health, routes, agent ws
    services/             # duffel, redis cache, (scrapers later)
frontend/
  src/
    App.tsx               # route search UI
    components/           # RouteList, AgentPanel
    api.ts, types.ts
docker-compose.yml        # Temporal, Redis, Postgres
.env.example
```

## Safety Guardrails (Technical Spec §5.2)

- Hard freeze on payment fields (`cvv`, `card_number`, `expiry`, `input[type="password"]`)
- Zero payment-credential ingestion anywhere in the system
- Isolated browser contexts, purged on session end
