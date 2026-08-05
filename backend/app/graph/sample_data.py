"""Sample multi-modal transit graph for local development.

Nodes are cities/transport hubs; edges carry a weight vector:
    cost (INR), duration_mins, mode ("flight" | "rail" | "road"), mode_change (bool)

Replace this seed data with live Duffel API + Playwright scraper feeds
(see services/duffel.py and services/scraper.py in Phase 1 tasks 1.2/1.3).
"""

SAMPLE_GRAPH: dict[str, dict[str, dict]] = {
    "DEL": {
        "BOM": {"cost": 4500, "duration_mins": 135, "mode": "flight", "mode_change": False},
        "BLR": {"cost": 5200, "duration_mins": 150, "mode": "flight", "mode_change": False},
        "CCU": {"cost": 3900, "duration_mins": 140, "mode": "flight", "mode_change": False},
        "PNQ": {"cost": 2100, "duration_mins": 620, "mode": "rail", "mode_change": True},
    },
    "BOM": {
        "HYD": {"cost": 2900, "duration_mins": 75, "mode": "flight", "mode_change": False},
        "BLR": {"cost": 1400, "duration_mins": 1560, "mode": "rail", "mode_change": True},
        "GOI": {"cost": 900, "duration_mins": 480, "mode": "road", "mode_change": True},
    },
    "BLR": {
        "HYD": {"cost": 800, "duration_mins": 420, "mode": "road", "mode_change": True},
        "MAA": {"cost": 650, "duration_mins": 360, "mode": "road", "mode_change": True},
    },
    "CCU": {
        "BOM": {"cost": 3800, "duration_mins": 165, "mode": "flight", "mode_change": False},
        "MAA": {"cost": 2900, "duration_mins": 125, "mode": "flight", "mode_change": False},
    },
    "PNQ": {
        "BOM": {"cost": 150, "duration_mins": 240, "mode": "road", "mode_change": True},
        "GOI": {"cost": 950, "duration_mins": 540, "mode": "road", "mode_change": True},
    },
    "GOI": {
        "BLR": {"cost": 1200, "duration_mins": 480, "mode": "road", "mode_change": True},
    },
    "HYD": {
        "MAA": {"cost": 2500, "duration_mins": 60, "mode": "flight", "mode_change": False},
    },
    "MAA": {},
}
