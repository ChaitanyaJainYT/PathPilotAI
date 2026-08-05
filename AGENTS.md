# AGENTS.md

## Working Style (IMPORTANT)

- **Do not run commands or modify the system directly.** Explain what to do, step by step, and let the user execute it themselves.
- The user is learning — always explain *why* a command does what it does, not just *what* to run.
- For anything complex or that touches the system (installs, config changes, destructive commands), ask for explicit permission before doing it — even then, prefer handing the user the command to run.
- After the user runs something, help interpret the output before moving to the next step.
- Read-only inspection (checking versions, paths, file contents) is fine to do yourself, but prefer showing the user the check command so they learn it.

## Project

**PathPilot AI** — autonomous multi-modal travel routing & agentic booking engine.

- Architecture: [PathPilot_AI_Technical_Specification.md](./PathPilot_AI_Technical_Specification.md)
- Stack: FastAPI backend (`backend/`), React+Vite+Tailwind frontend (`frontend/`), Temporal/Redis/Postgres via `docker-compose.yml`
- Setup status: backend deps installed in `backend/.venv`; Node v24 + Docker Desktop installed; WSL2 install still pending (blocks Docker engine)
- Local run (once WSL/docker ready):
  1. `docker compose up -d`
  2. `backend\.venv\Scripts\activate` then `uvicorn main:app --reload --port 8000` (from `backend/`)
  3. `npm install && npm run dev` (from `frontend/`)
