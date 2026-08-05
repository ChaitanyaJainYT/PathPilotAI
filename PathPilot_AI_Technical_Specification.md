# System Architecture Document & Technical Specification

## Project Name: PathPilot AI
**Subtitle:** Autonomous Multi-Modal Travel Routing & Agentic Booking Engine  
**Document Version:** 1.0.0  
**Target Audience:** Engineering Team (Data Engineers, AI Engineers, Backend/Full-Stack Engineers)  

---

## 1. Executive Summary & Problem Statement

### 1.1 The Problem
Navigating travel options across disparate platforms is highly fragmented and inefficient:
* **Fragmented Platforms:** Users must navigate separate interfaces for domestic/international flights, railway networks, and road transport.
* **Complex Multi-Modal Connections:** No single search engine effectively computes combined routes across air, rail, and road when direct connections do not exist or are suboptimal.
* **Repetitive Form Automation:** After selecting a complex journey, users are forced to manually enter passenger details across multiple provider websites.
* **Data Transparency vs. Payment Security:** Users want automated routing and pre-checkout form population without trusting an automated agent with sensitive financial instruments (credit cards, banking credentials).

### 1.2 The Solution
**PathPilot AI** is an autonomous travel routing and execution engine that unifies multi-modal transport discovery with human-in-the-loop web automation.

1. **Graph-Based Multi-Modal Pathfinder:** Evaluates flight, rail, and road routes simultaneously using directed graph algorithms to score paths across cost, total duration, and transfer friction.
2. **Autonomous Agentic Execution:** Leverages LLM-guided vision and DOM parsing agents to automatically navigate complex travel portals and populate passenger information.
3. **Human-in-the-Loop Payment Handoff:** Halts automated execution immediately upon reaching payment gateways, transferring control back to the user to safely finalize transactions.

---

## 2. High-Level System Architecture

```
                                    +-----------------------+
                                    |   React (Vite) UI     |
                                    |  (Client Dashboard)   |
                                    +-----------+-----------+
                                                |
                                                v  (REST / WebSocket SSE)
                                    +-----------+-----------+
                                    |    FastAPI Gateway    |
                                    +-----------+-----------+
                                                |
                                                v
                                    +-----------+-----------+
                                    | Temporal Engine Orchestrator |
                                    +-----+---------------+--+
                                          |               |
                    +---------------------+               +---------------------+
                    v                                                           v
+-------------------+-------------------+                       +---------------+-------------------+
|  Data & Graph Route Engine            |                       | Agentic Web Automator             |
|  - NetworkX Graph Traversal           |                       | - Browser-Use Framework           |
|  - Duffel API Integration (Flights)   |                       | - Groq API (LLM Engine)           |
|  - Playwright Transit Scrapers        |                       | - Playwright Headless Automation  |
|  - Upstash Redis Caching Layer        |                       | - DOM Parser & Safety Boundary    |
+-------------------+-------------------+                       +---------------+-------------------+
                    |                                                           |
                    +---------------------+               +---------------------+
                                          |               |
                                          v               v
                                    +-----+---------------+--+
                                    |  Supabase Postgres DB |
                                    +-----------------------+
```

---

## 3. Technology Stack & Tooling Matrix

All components in the tech stack utilize open-source frameworks or developer/free tiers to minimize deployment overhead while maintaining enterprise resilience.

| Subsystem | Tool / Framework | License / Pricing Tier | Engineering Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend UI** | React (Vite) + Tailwind CSS | Open Source | Single Page Application (SPA) displaying interactive route options and live agent state execution. |
| **API Gateway** | FastAPI (Python 3.11+) | Open Source | Asynchronous REST and WebSocket interface for client requests. |
| **Workflow State Machine**| Temporal.io (Self-Hosted via Docker)| Open Source | Managing long-running booking workflows, retries, pause/resume states, and handoffs. |
| **Graph & Route Engine** | NetworkX + Pandas | Open Source | Directed Acyclic Graph (DAG) construction, edge weight calculation, and multi-criteria optimization. |
| **Flight Ingestion** | Duffel API | Sandbox / Developer Free Tier | Flight segment search, live pricing estimates, and fare rules. |
| **Caching Layer** | Upstash Redis | Free Tier (10k ops/day) | In-memory storage for graph node lookups, active route weights, and API session states. |
| **Database** | Supabase (Postgres) | Free Tier (500MB DB) | Persistent store for user preferences, booking execution history, and session audit logs. |
| **Agentic Framework** | Browser-Use | Open Source | LLM-driven web automation framework for handling dynamic travel website interfaces. |
| **LLM Inference Engine** | Groq Cloud API (`llama-3.3-70b-versatile`) | Free Developer Tier | Ultra-low latency LLM inference for DOM parsing, tool calling, and input parameter mapping. |
| **Headless Automation** | Playwright (Python) | Open Source | Programmatic browser interaction, form field targeting, and element selection. |

---

## 4. Phase-by-Phase Implementation Roadmap

```
Phase 1: Graph Engine & Multi-Modal Routing
├── Task 1.1: Build NetworkX DAG architecture for transit hubs (nodes) and transport routes (edges).
├── Task 1.2: Integrate Duffel API sandbox for flight edge weights.
├── Task 1.3: Build Playwright scrapers for intercity rail/road schedules.
└── Task 1.4: Implement Multi-Objective Optimization algorithm (Score = w1*Cost + w2*Time + w3*Transfers).

Phase 2: Workflow State Machine & Resilience
├── Task 2.1: Deploy self-hosted Temporal engine using Docker Compose.
├── Task 2.2: Define Workflow State Machine (Search -> Route Selection -> Agent Spawn -> Form Fill -> Handoff).
└── Task 2.3: Implement error handling, DOM selector retries, and timeout fallback policies.

Phase 3: Agentic Browser Automation Engine
├── Task 3.1: Configure Browser-Use framework driven by Groq LLM API.
├── Task 3.2: Implement dynamic DOM parser to isolate passenger form fields.
└── Task 3.3: Set up strict security boundary rules (trigger pause on input[type="password"] or card fields).

Phase 4: Client Interface & Real-time Handoff
├── Task 4.1: Develop React (Vite) + Tailwind dashboard UI.
├── Task 4.2: Build WebSocket / SSE client connection to stream live agent steps.
└── Task 4.3: Implement secure human-in-the-loop payment handoff view and active session bridge.
```

---

## 5. Subsystem Deep-Dive & Engineering Specifications

### 5.1 Graph Pathfinding Algorithm Logic
The graph pathfinder models cities and transport hubs as nodes $V$ and transit routes as directed edges $E$. Each edge contains a vector of attributes: $\mathbf{e} = [\text{cost}, \text{duration}, \text{transfers}]$.

The multi-objective scoring function computes path weights based on user-defined weights ($w_1, w_2, w_3$):

$$\text{Score}(P) = \sum_{e \in P} \left( w_1 \cdot \hat{C}(e) + w_2 \cdot \hat{D}(e) \right) + w_3 \cdot T(P)$$

Where:
* $\hat{C}(e)$: Normalized cost score of edge $e$.
* $\hat{D}(e)$: Normalized duration score of edge $e$.
* $T(P)$: Total number of transfers/swaps between transport modes in path $P$.

```python
import networkx as nx

def calculate_route_score(graph, origin, destination, w_cost=0.4, w_time=0.4, w_transfers=0.2):
    # Finds Pareto-optimal paths across multi-modal transport nodes.
    def edge_weight(u, v, d):
        norm_cost = d.get('cost', 0) / 1000.0
        norm_time = d.get('duration_mins', 0) / 60.0
        transfer_penalty = 1.0 if d.get('mode_change', False) else 0.0
        return (w_cost * norm_cost) + (w_time * norm_time) + (w_transfers * transfer_penalty)

    shortest_path = nx.dijkstra_path(graph, source=origin, target=destination, weight=edge_weight)
    return shortest_path
```

### 5.2 Agent Execution & Safety Protocol
The agentic layer utilizes `Browser-Use` to translate high-level intent into DOM interaction parameters.

#### Safety Guardrails
1. **DOM Inspection Filter:** Prior to executing `click` or `type` events, the agent checks the node type and attributes.
2. **Hard Intercept Rules:** If an element selector matches payment terms (`cvv`, `card_number`, `expiry`, `input[type="password"]`), execution immediately freezes.
3. **Session Preservation:** The browser context (cookies, active DOM state) is preserved in a containerized session for user takeover.

---

## 6. Non-Functional Requirements & Security Protocols

### 6.1 Security & Compliance
* **Zero Credit Card Ingestion:** The application architecture forbids storing or accepting payment credentials within the local database, memory cache, or agent prompts.
* **Session Isolation:** Each automated booking execution runs inside an isolated browser context, purged upon session termination.
* **API Rate Limiting:** Redis token-bucket rate limiters throttle calls to external transport portals to avoid IP bans.

### 6.2 Performance & Scalability
* **Graph Query Latency:** Pre-cached graph segments in Redis must resolve route requests in $\le 300\text{ms}$.
* **Agent Stream Latency:** Real-time execution logs pushed to the frontend via WebSockets must maintain sub-100ms transmission delay.

---

## 7. Developer Onboarding & Local Setup

### 7.1 Prerequisites
* Python 3.11+
* Node.js v18+
* Docker & Docker Compose
* Groq API Key & Duffel API Sandbox Key

### 7.2 Local Environment Bootup

```bash
# 1. Clone repository & install dependencies
git clone https://github.com/your-org/pathpilot-ai.git
cd pathpilot-ai

# 2. Launch infrastructure containers (Temporal Engine, Redis, Postgres)
docker-compose up -d

# 3. Setup Backend Service
cd backend
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# 4. Setup React Client UI
cd ../frontend
npm install
npm run dev
```

---
*End of Technical Specification Document.*
