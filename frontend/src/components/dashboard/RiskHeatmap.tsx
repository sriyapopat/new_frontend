import { useEffect, useMemo, useState } from "react";
import { Flame } from "lucide-react";
import type { HeatmapCell } from "@/services/mockData";
import { fetchHeatmap } from "@/services/api";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const colorFor = (v: number) => {
  // 0..100 -> cyan -> amber -> rose
  if (v < 25) return `rgba(34,211,238,${0.15 + v / 200})`;
  if (v < 55) return `rgba(245,158,11,${0.25 + v / 220})`;
  return `rgba(244,63,94,${0.35 + v / 200})`;
};

export const RiskHeatmap = () => {
  const [data, setData] = useState<HeatmapCell[] | null>(null);

  useEffect(() => {
    fetchHeatmap().then(setData);
  }, []);

  const grid = useMemo(() => {
    const m = new Map<string, number>();
    if (!data) return null;
    for (const c of data) m.set(`${c.day}-${c.hour}`, c.value);
    return m;
  }, [data]);

  return (
    <div
      className="rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="risk-heatmap"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-rose-400" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Risk Heatmap
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Activity intensity · hour × day</h3>
        </div>
        <div className="hidden items-center gap-2 text-[10px] text-zinc-400 sm:flex">
          <span>Low</span>
          <div className="h-2 w-32 rounded-full bg-gradient-to-r from-cyan-500/40 via-amber-500/60 to-rose-500/80" />
          <span>High</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        {!grid ? (
          <div className="shimmer h-[180px] w-full rounded-xl" />
        ) : (
          <div className="min-w-[640px]">
            {/* Hour ticks */}
            <div className="mb-1 grid grid-cols-[44px_repeat(24,minmax(0,1fr))] gap-1">
              <div />
              {Array.from({ length: 24 }).map((_, h) => (
                <div
                  key={h}
                  className="text-center font-mono text-[9px] text-zinc-500"
                >
                  {h % 3 === 0 ? `${h.toString().padStart(2, "0")}` : ""}
                </div>
              ))}
            </div>
            {DAYS.map((d) => (
              <div
                key={d}
                className="mb-1 grid grid-cols-[44px_repeat(24,minmax(0,1fr))] items-center gap-1"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {d}
                </div>
                {Array.from({ length: 24 }).map((_, h) => {
                  const v = grid.get(`${d}-${h}`) ?? 0;
                  return (
                    <div
                      key={h}
                      title={`${d} ${h}:00 · ${v}`}
                      className="h-6 rounded-sm transition-transform hover:scale-110"
                      style={{ background: colorFor(v) }}
                      data-testid={`heatmap-cell-${d}-${h}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
