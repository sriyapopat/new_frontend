import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity } from "lucide-react";
import type { FraudTrendPoint } from "@/services/mockData";
import { fetchFraudTrend } from "@/services/api";
import { ChartTooltip } from "@/components/dashboard/ChartTooltip";

export const FraudTrendsChart = () => {
  const [data, setData] = useState<FraudTrendPoint[] | null>(null);

  useEffect(() => {
    fetchFraudTrend().then(setData);
  }, []);

  return (
    <div
      className="rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="fraud-trends-chart"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-cyan-400" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Fraud Trends
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Attempted vs Blocked vs Fraud</h3>
        </div>
        <div className="hidden items-center gap-3 text-[11px] text-zinc-400 sm:flex">
          <Legendish color="#f43f5e" label="Attempted" />
          <Legendish color="#22d3ee" label="Blocked" />
          <Legendish color="#a78bfa" label="Fraud" />
        </div>
      </div>

      <div className="h-[320px] w-full">
        {!data ? (
          <div className="shimmer h-full w-full rounded-xl" />
        ) : (
          <ResponsiveContainer width="99%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="grad-attempted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="grad-blocked" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="grad-fraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 6" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fill: "#a1a1aa", fontSize: 11, fontFamily: "JetBrains Mono" }}
                tickLine={false}
                axisLine={false}
                interval={Math.max(0, Math.floor((data.length - 1) / 6))}
              />
              <YAxis
                tick={{ fill: "#a1a1aa", fontSize: 11, fontFamily: "JetBrains Mono" }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <Tooltip cursor={{ stroke: "#27272a", strokeWidth: 1 }} content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="attempted"
                stroke="#f43f5e"
                strokeWidth={2.5}
                fill="url(#grad-attempted)"
              />
              <Area
                type="monotone"
                dataKey="blocked"
                stroke="#22d3ee"
                strokeWidth={2.5}
                fill="url(#grad-blocked)"
              />
              <Area
                type="monotone"
                dataKey="fraud"
                stroke="#a78bfa"
                strokeWidth={2.5}
                fill="url(#grad-fraud)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

const Legendish = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-1.5">
    <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
    {label}
  </div>
);
