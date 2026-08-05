import { useState } from "react";
import { fetchRoute } from "./api";
import type { RouteResult } from "./types";
import RouteList from "./components/RouteList";
import AgentPanel from "./components/AgentPanel";

export default function App() {
  const [origin, setOrigin] = useState("DEL");
  const [destination, setDestination] = useState("MAA");
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSearch() {
    setLoading(true);
    setError(null);
    try {
      setRoute(await fetchRoute(origin, destination, { w_cost: 0.4, w_time: 0.4, w_transfers: 0.2 }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-slate-900 text-white px-6 py-4">
        <h1 className="text-xl font-semibold">PathPilot AI</h1>
        <p className="text-slate-400 text-sm">Autonomous multi-modal travel routing</p>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="bg-white rounded-lg shadow p-4 flex gap-3 items-end">
          <label className="flex-1">
            <span className="text-xs font-medium text-slate-500">Origin</span>
            <input
              className="mt-1 w-full rounded border px-3 py-2 uppercase"
              value={origin}
              maxLength={3}
              onChange={(e) => setOrigin(e.target.value.toUpperCase())}
            />
          </label>
          <label className="flex-1">
            <span className="text-xs font-medium text-slate-500">Destination</span>
            <input
              className="mt-1 w-full rounded border px-3 py-2 uppercase"
              value={destination}
              maxLength={3}
              onChange={(e) => setDestination(e.target.value.toUpperCase())}
            />
          </label>
          <button
            onClick={onSearch}
            disabled={loading}
            className="rounded bg-slate-900 px-5 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Searching..." : "Find Route"}
          </button>
        </div>

        {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-3">{error}</p>}
        {route && <RouteList route={route} />}
        <AgentPanel />
      </main>
    </div>
  );
}
