import { useEffect, useState } from "react";

interface AgentEvent {
  session_id: string;
  event: string;
  payload?: string;
}

export default function AgentPanel() {
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(`ws://${window.location.host}/api/v1/ws/agent/demo-session`);
    ws.onopen = () => setConnected(true);
    ws.onmessage = (msg) => setEvents((prev) => [...prev.slice(-50), JSON.parse(msg.data)]);
    ws.onclose = () => setConnected(false);
    return () => ws.close();
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Agent Execution Stream</h2>
        <span
          className={`h-2.5 w-2.5 rounded-full ${connected ? "bg-emerald-500" : "bg-slate-300"}`}
          title={connected ? "connected" : "disconnected"}
        />
      </div>
      <p className="text-xs text-slate-400 mt-1">
        Phase 4 stub — will stream live Browser-Use agent steps (search → form fill → payment handoff).
      </p>
      <pre className="mt-3 max-h-64 overflow-auto rounded bg-slate-900 text-emerald-300 text-xs p-3">
        {events.length === 0
          ? "Awaiting agent events..."
          : events.map((e, i) => JSON.stringify(e, null, 2)).join("\n")}
      </pre>
    </div>
  );
}
