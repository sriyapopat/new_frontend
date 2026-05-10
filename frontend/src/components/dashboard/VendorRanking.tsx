import { useEffect, useState } from "react";
import { Network, TrendingDown, TrendingUp } from "lucide-react";
import type { Vendor } from "@/services/mockData";
import { fetchVendors } from "@/services/api";

const scoreColor = (s: number) => {
  if (s >= 70) return { bar: "bg-rose-500", chip: "text-rose-300" };
  if (s >= 50) return { bar: "bg-amber-400", chip: "text-amber-300" };
  return { bar: "bg-emerald-400", chip: "text-emerald-300" };
};

export const VendorRanking = () => {
  const [vendors, setVendors] = useState<Vendor[] | null>(null);

  useEffect(() => {
    fetchVendors().then((v) => setVendors([...v].sort((a, b) => b.riskScore - a.riskScore)));
  }, []);

  return (
    <div
      className="h-full rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="vendor-ranking"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Network className="h-4 w-4 text-cyan-300" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Vendor Ranking
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Highest risk vendors</h3>
        </div>
      </div>

      <div className="space-y-3">
        {!vendors &&
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="shimmer h-14 rounded-xl" />
          ))}

        {vendors?.map((v, i) => {
          const sc = scoreColor(v.riskScore);
          const positiveTrend = v.trend >= 0;
          return (
            <div
              key={v.id}
              className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.05]"
              data-testid={`vendor-row-${i}`}
            >
              <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-white/5 font-mono text-[11px] text-zinc-300">
                #{i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="truncate text-sm font-medium text-white">{v.name}</div>
                  <div className={`font-mono text-sm ${sc.chip}`}>{v.riskScore}</div>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {v.category} · {v.volume.toLocaleString()} tx
                  </div>
                  <div
                    className={`flex items-center gap-0.5 font-mono text-[10px] ${
                      positiveTrend ? "text-rose-300" : "text-emerald-300"
                    }`}
                  >
                    {positiveTrend ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    {Math.abs(v.trend).toFixed(1)}%
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full ${sc.bar}`}
                    style={{
                      width: `${v.riskScore}%`,
                      boxShadow: "0 0 8px currentColor",
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
