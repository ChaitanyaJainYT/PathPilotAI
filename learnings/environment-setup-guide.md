# PathPilot AI — Developer Setup Guide (Windows)

> **Read me first.** You only need to know *Python* and *git* to follow this. Every command is
> explained — what it does and *why* it's needed. This documents the exact journey taken to get
> this project running on a Windows machine, including every pitfall we hit and how we solved it.

---

## Table of contents

1. [The big picture](#1-the-big-picture)
2. [What "done" looks like](#2-what-done-looks-like)
3. [Prerequisites](#3-prerequisites)
4. [Step 0 — Repo hygiene](#4-step-0--repo-hygiene)
5. [Step 1 — Node.js (the runtime for the UI)](#5-step-1--nodejs-the-runtime-for-the-ui)
6. [Step 2 — The WSL saga (why Docker needs it)](#6-step-2--the-wsl-saga-why-docker-needs-it)
7. [Step 3 — Disk space — the silent blocker](#7-step-3--disk-space--the-silent-blocker)
8. [Step 4 — Docker Engine inside WSL2 (no Docker Desktop)](#8-step-4--docker-engine-inside-wsl2-no-docker-desktop)
9. [Step 5 — Bring up the infrastructure](#9-step-5--bring-up-the-infrastructure)
10. [Step 6 — Run the application](#10-step-6--run-the-application)
11. [Daily workflow — how to start everything](#11-daily-workflow--how-to-start-everything)
12. [Troubleshooting reference](#12-troubleshooting-reference)
13. [Glossary — the words everyone uses](#13-glossary--the-words-everyone-uses)

---

## 1. The big picture

**PathPilot AI** is a travel-routing web app. It has three cooperating layers:

```
+------------------+      REST/WebSocket       +---------------------+
| React UI (Vite)  | -----------------------> | FastAPI gateway     |
|  browser app     |  <---------------------- |  Python backend     |
+------------------+                          +----------+----------+
                                                          |
                                              +-----------v-----------+
                                              |  Supporting services   |
                                              |  - Postgres (database) |
                                              |  - Redis (cache)       |
                                              |  - Temporal (workflow) |
                                              +-----------------------+
```

The UI and backend are **application code** (JS and Python). Postgres, Redis and Temporal are
**infrastructure** — processes your app needs to talk to.

- **Docker** is the tool that runs that infrastructure for you. It packages each service into a
  self-contained "container" so you don't install Postgres/Redis/Temporal directly on your PC.
- **Docker Compose** is the file (`docker-compose.yml`) that says *"run these three containers,
  connected on a private network, with these ports"*.

> **Mental model:** Docker is like a delivery service. A *container* is a sealed box containing one
> whole program + everything it needs to run. `docker compose up -d` is "order and unpack all the
> boxes and keep them running in the background". Your app connects to them through their
> *ports* (think: doors).

---

## 2. What "done" looks like

After following this guide you will have:

| What | Where | How to check |
| :--- | :--- | :--- |
| Postgres (database) | `localhost:5432` | part of `docker compose ps` |
| Redis (cache) | `localhost:6379` | part of `docker compose ps` |
| Temporal (workflow engine) | `localhost:7233` | part of `docker compose ps` |
| Temporal UI (dashboard) | `localhost:8080` | browser → a workflow dashboard |
| FastAPI backend | `localhost:8000` | browser → `http://localhost:8000/docs` |
| React UI | `localhost:5173` | browser → the PathPilot dashboard |

---

## 3. Prerequisites

Install these before starting:

| Tool | Why |
| :--- | :--- |
| **Python 3.11+** | The FastAPI backend runs on it. |
| **git** | To clone the code and track changes. |
| **Node.js 18+** | The runtime that executes the JavaScript UI and its build tooling. |
| **WSL2** | Windows' Linux subsystem — *Docker's engine runs inside a Linux VM*. See Step 2. |
| **Docker Engine** | Runs the infrastructure containers (installed *inside* WSL2). See Step 4. |

> **Not required:** Docker Desktop. We deliberately do not use it (see Step 4 for why).

---

## 4. Step 0 — Repo hygiene

```
git clone <your-repo-url>
cd PathPilotAI
```

Create your local secrets file from the template (the template is committed, your real `.env`
never is — it's in `.gitignore` so secrets can't leak):

```
copy .env.example .env
```

Open `.env` and fill in the two API-keys placeholders (`GROQ_API_KEY`, `DUFFEL_API_KEY`) when you
have them from their free tiers. The app *starts* without them — they're only consumed by the
live flight-search and LLM features.

---

## 5. Step 1 — Node.js (the runtime for the UI)

**Why it exists:** our UI framework is React, which is JavaScript. Something has to *run*
JavaScript on your PC while you develop — that's Node.js. It also ships **npm**, the tool that
downloads and installs the UI's third-party libraries (React, the build tool Vite, etc.).

> **Common confusion — Node.js vs Next.js:** Next.js is a *framework built on top of* Node.js;
> they're not alternatives. This project uses **Vite + React** (plain client-side dashboard) by
> design — see the tech spec. Node.js is simply the runtime underneath.

**Install:** download the LTS installer from nodejs.org and run it. Defaults are fine.

**Verify** (in a new terminal, so PATH is fresh):
```
node --version
npm --version
```

> **Pitfall we hit:** right after installing, `node` was "not recognized". Installing a program adds
> its folder to Windows' PATH list (folders searched for executables), but **already-open terminals
> keep their old PATH snapshot**. Fix: open a new terminal (or reboot).

---

## 6. Step 2 — The WSL saga (why Docker needs it)

### Why WSL at all?

Docker containers are *Linux* programs. On Windows, Docker runs them inside a lightweight Linux
virtual machine. **WSL2** (Windows Subsystem for Linux, version 2) is the modern Windows VM
technology that Docker uses for that machine.

### The confusion: `wsl.exe` exists, but WSL isn't "installed"

Windows ships a `wsl.exe` *stub* by default. Running `wsl --status` during our setup said
*"Windows Subsystem for Linux is not installed"* — proving the stub was useless until real
WSL components were installed.

### A failed attempt and why it failed

`wsl --install` (run in an **Administrator** terminal) downloads WSL and installs it via an MSI
(Windows' standard installer format). Our first run failed with `Catastrophic failure`.

**The real cause:** the C: drive had only **1.6 GB free**. MSI installs need room to unpack, and
Windows behaves badly in low-disk state. **Lesson: always check disk space first when a Windows
installer fails without an obvious reason.**

Freeing disk space:
- Run **Disk Cleanup** (`cleanmgr`) in admin mode → **Clean up system files**. Old Windows
  Update backups often reclaim 5-20 GB.
- Delete caches you don't need (e.g. Hugging Face model cache under
  `C:\Users\<you>\.cache\huggingface`) — harmless to remove, re-downloadable.

### Diagnosing our way through

| Check | Command | What it tells us |
| :--- | :--- | :--- |
| Am I really admin? | `whoami /groups \| findstr /i "S-1-16-12288"` | prints "High Mandatory Level" = elevated. (The `.IsInRole()` PowerShell one-liner lied to us — the `whoami` approach is authoritative.) |
| Any pending reboot blocking installs? | `Test-Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending"` | `True` = reboot first. |
| Windows Update service healthy? | `Get-Service wuauserv` | WSL install depends on this infra; a stopped service can crash installs. |
| Is CPU virtualization on? | `wsl -l -v` (does a distro run as version 2?) | If a WSL2 VM runs, virtualization is on. |

### The manual install route — the reliable fallback

`wsl --install` failed at launching the MSI internally. Installing that same MSI **directly**
isolated the failing step and gave us real error messages:

1. Go to `https://github.com/microsoft/WSL/releases/latest` in a browser.
2. Download `wsl.2.x.x.x64.msi` (not arm64) and double-click it → approve UAC.
3. Verify: `wsl --version` should print a version block (kernel, WSLg, etc.).

> **Lesson:** when a meta-installer ("helper" tool that performs several steps) fails in a *step
> you can't see*, do that step yourself. You get transparency and better error messages.

### Then add a Linux distribution

WSL is just the machinery; you still need an actual Linux OS inside it (a "distro" — here,
Ubuntu):

```
wsl --install -d Ubuntu
```

This downloads Ubuntu, boots the VM, and asks you to create a **Linux username + password**
(separate from your Windows login). Note the user/password — you'll be asked for it via `sudo`.

Verify: `wsl -l -v` shows `Ubuntu` with **VERSION 2** (v1 would be wrong for Docker).

### (Optional tracking) The hypervisor layer

Docker Desktop's error dialogue blamed BIOS virtualization, but our checks proved the opposite:
Ubuntu was *running as a WSL2 VM*, so virtualization was on. `bcdedit /enum "{current}" | findstr
hypervisor` showed `hypervisorlaunchtype Auto` (the Windows hypervisor is enabled). **Lesson:
don't trust a vendor's generic error message — verify the actual subsystem with checks.**

---

## 7. Step 3 — Disk space (the silent blocker)

Repeated, because it *is* the cause of more failing installs than anything else. Your goal:

- **Now:** 2-3 GB free → enough for WSL + Ubuntu + Docker images.
- **Later:** Docker images for Postgres/Redis/Temporal + a growing volume for data can reach
  10-30 GB. Keep **at least 10-15% of the drive free** at all times.

Check it before *any* heavy install:
```
Get-Volume C | Select-Object @{n='FreeGB';e={[math]::Round($_.SizeRemaining/1GB,1)}}
```

---

## 8. Step 4 — Docker Engine inside WSL2 (no Docker Desktop)

### Why not Docker Desktop?

Docker Desktop is the GUI product, but:
- it was stuck at launch on our machine (core-isolation/VMware conflicts — nothing to do with our
  project),
- it's unnecessary: the *engine* (the part that actually runs containers) is a Linux program, and
  we already have a Linux VM via WSL2.

**Decision:** install the official Docker *Engine* directly inside Ubuntu. More performant, no
GUI overhead, no Desktop conflicts, and `docker compose` works identically.

### Install (inside the Ubuntu terminal — NOT PowerShell)

```
sudo apt update
sudo apt install -y ca-certificates curl gnupg

# Trust Docker's official download server (adds its signing key)
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

# Tell apt where to find Docker's packages, then install the engine + compose plugin
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# Start Docker automatically on boot (requires systemd, which modern Ubuntu WSL has)
sudo systemctl enable --now docker
```

**Explaining the parts:**
- `apt` = Ubuntu's package manager (like `pip` for Python, but for the OS).
- `curl ... | sudo gpg --dearmor` = download Docker's public key so your machine trusts their
  packages (security: verify who signs what you install).
- `docker-ce` = Docker *Community Edition* server + `docker-ce-cli` = the `docker` command;
  `docker-compose-plugin` gives the `docker compose` subcommand.

### Verify the engine actually works

```
sudo docker run hello-world
```

`hello-world` is a tiny test image that prints a success message and exits. Seeing that message
means the whole engine pipeline (download image → create container → run it) works.

### Stop needing `sudo` on every docker command

Docker's socket is owned by a staff group; add yourself to it so you can run plain `docker`:

```
sudo usermod -aG docker $USER
```

**Why `newgrp docker` was unnecessary:** group memberships are read at *login*, so this takes
effect for *new* terminal sessions automatically. (`newgrp` isn't even installed in modern
Ubuntu — it's a legacy tool; don't bother installing it.)

### How Windows and WSL share the network

Windows **localhost is forwarded into the WSL2 VM automatically**. So a container listening on
`5432` in WSL is reachable as `localhost:5432` from a Windows browser or app. No extra config.

---

## 9. Step 5 — Bring up the infrastructure

### Meet `docker-compose.yml`

From the project root, the services are:

| Service | Image | Port | Purpose |
| :--- | :--- | :--- | :--- |
| `postgres` | `postgres:16-alpine` | 5432 | App database |
| `redis` | `redis:7-alpine` | 6379 | Caching layer |
| `temporal` | `temporalio/auto-setup:latest` | 7233 | Long-running workflow orchestrator |
| `temporal-ui` | `temporalio/ui:latest` | 8080 | Web dashboard for Temporal |

### Start everything

From the Ubuntu terminal (or `wsl -d Ubuntu`), inside the project folder — your Windows drives
appear under `/mnt/c`:

```
cd /mnt/c/Users/<you>/.../PathPilotAI
docker compose up -d
```

`up` = create & start; `-d` = detached (run in the background; the terminal is free again). The
first run **pulls** the images (downloads ~1-2 GB — a few minutes).

Check state:

```
docker compose ps
```

### Two bugs we hit and fixed in compose (know these!)

1. **Temporal couldn't reach Postgres.** The Temporal auto-setup image connects to Postgres with
   user `temporal`/password `temporal`, but the Postgres container was configured with
   `postgres`/`postgres`. Fix: made the Postgres container create the `temporal` user/db
   (matching the Temporal template), and aligned `.env.example`.
2. **Temporal refused to start** with `unable to validate dynamic config ... no such file or
   directory`. The `DYNAMIC_CONFIG_FILE_PATH=config/dynamicconfig/development-sql.yaml` env var
   we'd set pointed at a file that doesn't exist in newer Temporal images. Fix: removed the env
   var — the server's built-in defaults are fine for development.

> **Lesson:** `latest` images change over time; env vars a tutorial showed may be stale. Read the
> exact log, not the tutorial. The Temporal UI's 500 "Internal Error" vanished immediately once
> the engine behind it started reporting healthy — a classic symptom of "front-service is fine,
> back-service is down".

### Verify

- `docker compose ps` → all four show `Up` (Postgres also `(healthy)`).
- Browser → `http://localhost:8080` → **Temporal UI** (namespace "default", workflows list empty —
  correct, no workflows have run yet).

---

## 10. Step 6 — Run the application

> **State note (after the reset):** the app code was wiped to a blank slate, so the steps below
> apply **once you've rebuilt** `backend/main.py` and your UI. The *environment* steps in this
> guide (WSL, Docker, venv, npm) are all still valid and untouched.
>
> **Framework update:** the UI now uses **Next.js** (scaffolded with `create-next-app`) instead of
> Vite — dev server on **port 3000** (not 5173), started with `npm run dev` from `frontend/`.
> The `/api/*` → `localhost:8000` proxy lives in `frontend/next.config.ts` (`rewrites`).

> **You don't need to understand every line of code to run the app.** Treat this section like a
> checklist: three parts, each in its own terminal window. You will *not* remember the commands
> at first — that's normal, that's what this document is for. The mental model to hold onto is
> just two sentences:
> - The **backend** is a Python program listening on port **8000** (it answers questions about routes).
> - The **frontend** is a JavaScript program listening on port **3000** (it shows the page in your browser).
>
> Each needs **its own terminal window**, and both terminals must stay open while you work.

### Part 1 — Backend (Windows PowerShell, window #1)

Open a new PowerShell window and run these three lines, one at a time:

```powershell
cd C:\Users\<you>\...\PathPilotAI\backend
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000
```

- `.venv` is the Python *virtual environment* (isolated copy of libraries for this project).
- `uvicorn` is the ASGI server that hosts FastAPI. `--reload` restarts the server automatically
  whenever you save a `.py` file (instant feedback while coding).
- Verify: browser → `http://localhost:8000/docs` (interactive API documentation, auto-generated
  by FastAPI — your probably-first taste of Swagger).

### Part 2 — Frontend (a second Windows PowerShell, window #2)

```powershell
cd C:\Users\<you>\...\PathPilotAI\frontend
npm run dev
```

- `npm run dev` starts the Next.js dev server (port 3000), which compiles React on the fly and
  **proxies** `/api/*` requests to `localhost:8000` (the backend) — so the browser talks to *one*
  origin and Next forwards to FastAPI. That's the `rewrites` block in `next.config.ts`.

Success looks like:
```
▲ Next.js 16.x.x
- Local: http://localhost:3000
```

### Part 3 — Test the whole chain

1. Browser → http://localhost:3000 (the UI page)
2. Type `DEL` as origin, `MAA` as destination, click **Find Route**
3. The card shows the best route (DEL → CCU → MAA, with legs, costs, durations)

The chain you just triggered: **browser → Next.js (3000) → FastAPI (8000) → graph engine → JSON back**.
Search the same route twice and watch the badge change from `source: graph` to `source: cache`
(that's Redis working).

> **What "works" vs. "not yet" in Phase 1:** routes and costs come from a *hardcoded sample graph*
> (`backend/app/graph/sample_data.py`) — no real airlines yet. Live flight pricing via the Duffel
> API is the next milestone (Task 1.2).

---

## 11. Daily workflow — how to start everything

Your PC rebooted? This brings it all back (the commands are *idempotent* — running them again is
always safe):

| # | Window | Command | Needed every time? |
| :--- | :--- | :--- | :--- |
| 1 | Ubuntu terminal | `docker compose up -d` | yes |
| 2 | PowerShell #1 | `cd backend` → `Activate.ps1` → `uvicorn main:app --reload --port 8000` | yes (venv activation per window) |
| 3 | PowerShell #2 | `cd frontend` → `npm run dev` | yes |
| — | — | `npm install` | **no** — first time only |
| — | — | `copy .env.example .env` | **no** — first time only |

To stop: `Ctrl+C` in each app window; tear down containers with `docker compose down` (your
database data survives — only `down -v` deletes the volumes).

---

## 12. Troubleshooting reference

| Symptom | Likely cause | Fix |
| :--- | :--- | :--- |
| `node`/`npm` not recognized after install | stale terminal PATH | open a new terminal |
| Installer says "Catastrophic failure" | low disk free | free space (Disk Cleanup), retry |
| `wsl --status` says "not installed" | WSL component missing; `wsl.exe` is just a stub | `wsl --install` or manual MSI from GitHub releases |
| Docker (Desktop) claims virtualization off | generic misdiagnosis | verify with `wsl -l -v` (a running v2 distro proves it's on); check `bcdedit` hypervisor |
| Container shows `Exit`/`Restarting` | app-level start failure | `docker compose logs <service>` — read the real error |
| Web UI shows 500 | its upstream service is down | check the upstream's logs |
| `permission denied` on docker socket | your user not in `docker` group | `sudo usermod -aG docker $USER`, reopen the Ubuntu terminal |
| `/api` calls fail in UI but backend is up | proxy/port mismatch | frontend on 5173, backend on 8000 (vite.config.ts proxy) |

**Golden rule for debugging anything:** find the thing that prints the *most specific* message
(logs > status UIs > generic errors), read the last line, and search your own memory of what
changed *last*.

---

## 13. Glossary — the words everyone uses

| Term | Meaning |
| :--- | :--- |
| **Container** | A sandboxed process running one program + its dependencies, isolated from your OS. |
| **Image** | The read-only template a container is created from (like an ISO / a zip of a program). |
| **Docker Compose** | A YAML-declared way to run multiple containers together with networks & volumes. |
| **Port** | A numbered "door" on a machine. `5432` for Postgres, `8000` for FastAPI, `5173` for Vite. |
| **WSL2** | Windows' Linux VM layer; the runtime Docker's Linux containers execute on. |
| **Distro** | A Linux distribution (Ubuntu here) — the actual operating system inside the VM. |
| **npm** | Node's package manager — installs JS libraries; `npm install` fetches everything in `package.json`. |
| **Vite** | The dev server + build tool for the React UI; compiles TypeScript/JSX on the fly. |
| **Virtualenv (.venv)** | A folder holding an isolated set of Python libraries so projects don't clash. |
| **uvicorn** | A Python web server that runs the FastAPI application. |
| **Temporal** | A workflow engine: executes long, multi-step processes with retries — later used to orchestrate the agentic booking flow. |
| **MSI** | The standard Windows installer file format. |
| **UAC** | User Account Control — the "allow this app to make changes?" popup. |