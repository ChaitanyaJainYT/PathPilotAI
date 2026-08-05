import type { RouteResult } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE ?? "";

export async function fetchRoute(
  origin: string,
  destination: string,
  weights: { w_cost: number; w_time: number; w_transfers: number }
): Promise<RouteResult> {
  const params = new URLSearchParams({
    origin,
    destination,
    w_cost: String(weights.w_cost),
    w_time: String(weights.w_time),
    w_transfers: String(weights.w_transfers),
  });
  const resp = await fetch(`${API_BASE}/api/v1/routes?${params}`);
  if (!resp.ok) {
    const body = await resp.json().catch(() => ({}));
    throw new Error(body.detail ?? `Request failed: ${resp.status}`);
  }
  return resp.json();
}
