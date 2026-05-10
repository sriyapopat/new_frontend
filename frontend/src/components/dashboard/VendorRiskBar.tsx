import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3 } from "lucide-react";
import type { VendorBarPoint } from "@/services/mockData";
import { fetchVendorBar } from "@/services/api";
import { ChartTooltip } from "@/components/dashboard/ChartTooltip";

export const VendorRiskBar = () => {
  const [data, setData] = useState<VendorBarPoint[] | null>(null);

  useEffect(() => {
    fetchVendorBar().then(setData);
  }, []);

  return (
    <div
      className="rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="vendor-risk-bar"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-amber-300" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Vendor Risk Analytics
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Risk distribution by vendor</h3>
        </div>
        <div className="hidden items-center gap-3 text-[11px] text-zinc-400 sm:flex">
          <Pill color="#f43f5e" label="High" />
          <Pill color="#f59e0b" label="Medium" />
          <Pill color="#10b981" label="Low" />
        </div>
      </div>

      <div className="h-[320px] w-full">
        {!data ? (
          <div className="shimmer h-full w-full rounded-xl" />
        ) : (
          <ResponsiveContainer width="99%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 16, left: -8, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 6" vertical={false} />
              <XAxis
                dataKey="vendor"
                tick={{ fill: "#a1a1aa", fontSize: 11, fontFamily: "JetBrains Mono" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fill: "#a1a1aa", fontSize: 11, fontFamily: "JetBrains Mono" }}
                tickLine={false}
                axisLine={false}
                width={36}
              />
              <Tooltip cursor={{ fill: "rgba(255,255,255,0.04)" }} content={<ChartTooltip />} />
              <Bar dataKey="low" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="medium" stackId="a" fill="#f59e0b" />
              <Bar dataKey="high" stackId="a" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

const Pill = ({ color, label }: { color: string; label: string }) => (
  <div className="flex items-center gap-1.5">
    <span className="h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
    {label}
  </div>
);
