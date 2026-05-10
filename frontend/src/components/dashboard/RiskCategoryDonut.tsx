import { useEffect, useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { PieChart as PieIcon } from "lucide-react";
import type { CategoryRisk } from "@/services/mockData";
import { fetchRiskCategories } from "@/services/api";
import { ChartTooltip } from "@/components/dashboard/ChartTooltip";

export const RiskCategoryDonut = () => {
  const [data, setData] = useState<CategoryRisk[] | null>(null);

  useEffect(() => {
    fetchRiskCategories().then(setData);
  }, []);

  const total = useMemo(
    () => (data ? data.reduce((s, d) => s + d.value, 0) : 0),
    [data]
  );

  return (
    <div
      className="h-full rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="risk-category-donut"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <PieIcon className="h-4 w-4 text-violet-300" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Risk Categories
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Threat distribution</h3>
        </div>
      </div>

      <div className="relative mx-auto h-[220px] w-full">
        {!data ? (
          <div className="shimmer h-full w-full rounded-xl" />
        ) : (
          <ResponsiveContainer width="99%" height="100%">
            <PieChart>
              <Pie
                data={data as any[]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={64}
                outerRadius={92}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={d.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip unit="%" />} />
            </PieChart>
          </ResponsiveContainer>
        )}
        {data && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Total
            </div>
            <div className="font-mono text-3xl font-light tracking-tighter text-white">
              {total}%
            </div>
          </div>
        )}
      </div>

      {/* Legend list */}
      <div className="mt-5 space-y-2">
        {(data || Array.from({ length: 5 })).map((d: any, i) =>
          d ? (
            <div
              key={d.name}
              className="flex items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-white/5"
              data-testid={`donut-legend-${i}`}
            >
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ background: d.color, boxShadow: `0 0 12px -2px ${d.color}` }}
              />
              <span className="text-sm text-zinc-300">{d.name}</span>
              <span className="ml-auto font-mono text-xs text-zinc-400">{d.value}%</span>
            </div>
          ) : (
            <div key={i} className="shimmer h-6 w-full rounded" />
          )
        )}
      </div>
    </div>
  );
};
