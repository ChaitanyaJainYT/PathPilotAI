"""Multi-modal pathfinding over a NetworkX DAG (Technical Spec §5.1).

Score(P) = sum over edges of (w_cost * C_hat(e) + w_time * D_hat(e)) + w_transfers * T(P)
"""

import networkx as nx

from .sample_data import SAMPLE_GRAPH


def build_graph(data: dict[str, dict[str, dict]] | None = None) -> nx.DiGraph:
    g = nx.DiGraph()
    data = data or SAMPLE_GRAPH
    for origin, edges in data.items():
        g.add_node(origin)
        for dest, attrs in edges.items():
            g.add_edge(origin, dest, **attrs)
    return g


def edge_weight(w_cost: float, w_time: float, w_transfers: float):
    """Weight function bound to a user's preference vector (w1, w2, w3)."""

    def _weight(u, v, d):
        norm_cost = d.get("cost", 0) / 1000.0
        norm_time = d.get("duration_mins", 0) / 60.0
        transfer_penalty = 1.0 if d.get("mode_change", False) else 0.0
        return (w_cost * norm_cost) + (w_time * norm_time) + (w_transfers * transfer_penalty)

    return _weight


def find_best_route(
    graph: nx.DiGraph,
    origin: str,
    destination: str,
    w_cost: float = 0.4,
    w_time: float = 0.4,
    w_transfers: float = 0.2,
) -> dict:
    """Returns the lowest-score path plus its edge-level detail for the UI."""
    if origin not in graph or destination not in graph:
        raise nx.NetworkXNoPath(f"Unknown node(s): {origin}, {destination}")
    if not nx.has_path(graph, origin, destination):
        raise nx.NetworkXNoPath(f"No route from {origin} to {destination}")

    nodes = nx.dijkstra_path(graph, origin, destination, weight=edge_weight(w_cost, w_time, w_transfers))
    legs = []
    for u, v in zip(nodes[:-1], nodes[1:]):
        attrs = dict(graph[u][v])
        legs.append(
            {
                "from": u,
                "to": v,
                "mode": attrs["mode"],
                "cost": attrs["cost"],
                "duration_mins": attrs["duration_mins"],
                "mode_change": attrs["mode_change"],
            }
        )

    return {
        "path": nodes,
        "legs": legs,
        "total_cost": sum(l["cost"] for l in legs),
        "total_duration_mins": sum(l["duration_mins"] for l in legs),
        "transfers": sum(1 for l in legs if l["mode_change"]),
        "weights": {"w_cost": w_cost, "w_time": w_time, "w_transfers": w_transfers},
    }
