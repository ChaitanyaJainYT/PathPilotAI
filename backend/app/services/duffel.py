"""Duffel API integration for live flight edge weights (Technical Spec §3).

Phase 1 Task 1.2: Duffel Sandbox / Developer Free Tier.
Add your sandbox key to .env, then implement `search_flights` against
https://api.duffel.com/air (Offer Requests endpoint).
"""

import httpx

from ..config import get_settings

DUFFEL_BASE_URL = "https://api.duffel.com/air"


def _headers() -> dict[str, str]:
    settings = get_settings()
    return {
        "Authorization": f"Bearer {settings.duffel_api_key}",
        "Duffel-Version": "v1",
        "Content-Type": "application/json",
    }


def is_configured() -> bool:
    return bool(get_settings().duffel_api_key)


async def search_flights(origin: str, destination: str, date: str) -> list[dict]:
    """Stub: returns an empty list until the sandbox key is wired up.

    TODO(Task 1.2): POST /air/offer_requests with cabin_class + passengers,
    then map each offer slice into a graph edge weight vector.
    """
    if not is_configured():
        return []
    async with httpx.AsyncClient(base_url=DUFFEL_BASE_URL) as client:
        resp = await client.post("/offer_requests", headers=_headers(), json={
            "data": {
                "slices": [{"origin": origin, "destination": destination, "departure_date": date}],
                "passengers": [{"type": "adult"}],
            }
        })
        resp.raise_for_status()
        return resp.json().get("data", {}).get("offers", [])
