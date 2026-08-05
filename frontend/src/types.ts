export interface RouteLeg {
  from: string;
  to: string;
  mode: "flight" | "rail" | "road";
  cost: number;
  duration_mins: number;
  mode_change: boolean;
}

export interface RouteResult {
  source: "graph" | "cache";
  path: string[];
  legs: RouteLeg[];
  total_cost: number;
  total_duration_mins: number;
  transfers: number;
  weights: { w_cost: number; w_time: number; w_transfers: number };
}
