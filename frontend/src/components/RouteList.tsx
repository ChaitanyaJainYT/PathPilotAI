import type { RouteResult, RouteLeg } from "../types";

const MODE_STYLES: Record<RouteLeg["mode"], string> = {
  flight: "bg-sky-100 text-sky-800",
  rail: "bg-emerald-100 text-emerald-800",
  road: "bg-amber-100 text-amber-800",
};

export default function RouteList({ route }: { route: RouteResult }) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold">
          {route.path.join(" → ")}
          <span className="ml-2 text-xs font-normal text-slate-400">source: {route.source}</span>
        </h2>
        <div className="text-sm text-slate-500">
          ₹{route.total_cost.toLocaleString("en-IN")} · {route.total_duration_mins} min · {route.transfers} transfers
        </div>
      </div>

      <ol className="mt-4 space-y-2">
        {route.legs.map((leg, i) => (
          <li key={i} className="flex items-center gap-3 text-sm">
            <span className="font-medium">{leg.from}</span>
            <span className={`rounded px-2 py-0.5 text-xs font-medium ${MODE_STYLES[leg.mode]}`}>
              {leg.mode}
              {leg.mode_change ? " (mode change)" : ""}
            </span>
            <span className="text-slate-500">₹{leg.cost.toLocaleString("en-IN")}</span>
            <span className="text-slate-400">· {leg.duration_mins} min</span>
            <span className="text-slate-400">→</span>
            <span className="font-medium">{leg.to}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
