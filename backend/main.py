"""FastAPI gateway entrypoint (Technical Spec §7.2).

Run:  uvicorn main:app --reload --port 8000
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import agent, health, routes

app = FastAPI(
    title="PathPilot AI",
    description="Autonomous multi-modal travel routing & agentic booking engine",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(routes.router)
app.include_router(agent.router)


@app.get("/")
async def root() -> dict:
    return {"message": "PathPilot AI backend is running", "docs": "/docs"}
