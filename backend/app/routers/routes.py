"""Route search API (Phase 1: graph-based multi-modal routing)."""

import json

from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

from ..graph.engine import build_graph, find_best_route
from ..services.cache import cache_get, cache_set

router = APIRouter(prefix="/api/v1", tags=["routes"])


class RouteRequest(BaseModel):
    origin: str
    destination: str
    w_cost: float = 0.4
    w_time: float = 0.4
    w_transfers: float = 0.2


@router.get("/routes")
async def get_routes(
    origin: str = Query(..., min_length=3, max_length=3),
    destination: str = Query(..., min_length=3, max_length=3),
    w_cost: float = Query(0.4, ge=0, le=1),
    w_time: float = Query(0.4, ge=0, le=1),
    w_transfers: float = Query(0.2, ge=0, le=1),
) -> dict:
    cache_key = f"route:{origin}:{destination}:{w_cost}:{w_time}:{w_transfers}"
    cached = cache_get(cache_key)
    if cached:
        return {"source": "cache", **json.loads(cached)}

    try:
        result = find_best_route(build_graph(), origin.upper(), destination.upper(), w_cost, w_time, w_transfers)
    except Exception as exc:  # networkx raises NoPath/NodeNotFound
        raise HTTPException(status_code=404, detail=str(exc))

    cache_set(cache_key, json.dumps(result))
    return {"source": "graph", **result}
