import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ResponsiveContainer, Area, AreaChart } from "recharts";
import type { KpiPoint } from "@/services/mockData";
import { fetchKpis } from "@/services/api";
import { AnimatedCounter } from "@/components/dashboard/AnimatedCounter";

const fmt = (n: number, unit?: KpiPoint["unit"]) => {
  if (unit === "currency") {
    if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
    if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
    return `$${Math.round(n).toLocaleString()}`;
  }
  if (unit === "percent") return `${n.toFixed(1)}%`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return Math.round(n).toLocaleString();
};

const ACCENTS = [
  { stroke: "#22d3ee", fill: "url(#kpi-grad-cyan)", chip: "text-cyan-300 bg-cyan-500/10 border-cyan-500/20" },
  { stroke: "#a78bfa", fill: "url(#kpi-grad-violet)", chip: "text-violet-300 bg-violet-500/10 border-violet-500/20" },
  { stroke: "#f43f5e", fill: "url(#kpi-grad-rose)", chip: "text-rose-300 bg-rose-500/10 border-rose-500/20" },
  { stroke: "#10b981", fill: "url(#kpi-grad-emerald)", chip: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20" },
];

const KpiSkeleton = () => (
  <div className="h-[148px] rounded-2xl border border-white/5 bg-zinc-900/50 p-5">
    <div className="shimmer mb-3 h-3 w-24 rounded" />
    <div className="shimmer mb-3 h-8 w-32 rounded" />
    <div className="shimmer h-12 w-full rounded" />
  </div>
);

export const HeroSection = () => {
  const [kpis, setKpis] = useState<KpiPoint[] | null>(null);

  useEffect(() => {
    fetchKpis().then(setKpis);
  }, []);

  return (
    <section className="space-y-5" data-testid="hero-section">
      {/* Header strip */}
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 p-6 backdrop-blur-xl sm:p-8">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(34,211,238,0.18), transparent)",
          }}
          aria-hidden
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Live monitoring · last 24h
            </div>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Fraud Intelligence{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-200 to-violet-300 bg-clip-text text-transparent">
                Command Center
              </span>
            </h1>
            <p className="mt-2 max-w-xl text-sm text-zinc-400">
              Real-time signals across vendors, customers, and devices. AI engines flagged
              <span className="font-mono text-zinc-200"> 342 high-risk events </span> in the last hour.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["1H", "24H", "7D", "30D"].map((r, i) => (
              <button
                key={r}
                data-testid={`hero-range-${r}`}
                className={[
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-all",
                  i === 1
                    ? "border-cyan-400/30 bg-cyan-500/10 text-cyan-200 shadow-[0_0_18px_-4px_rgba(34,211,238,0.4)]"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10",
                ].join(" ")}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {!kpis &&
          Array.from({ length: 4 }).map((_, i) => <KpiSkeleton key={i} />)}

        {kpis &&
          kpis.map((k, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            const positive = k.change >= 0;
            const sparkData = k.spark.map((y, x) => ({ x, y }));
            return (
              <motion.div
                key={k.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/60 p-5 backdrop-blur-xl transition-all hover:border-white/10 hover:shadow-2xl"
                data-testid={`kpi-card-${i}`}
              >
                <div className="flex items-start justify-between">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                    {k.label}
                  </div>
                  <span
                    className={`inline-flex items-center gap-0.5 rounded-full border px-1.5 py-0.5 font-mono text-[10px] ${
                      positive
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                        : "border-rose-500/20 bg-rose-500/10 text-rose-300"
                    }`}
                  >
                    {positive ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {Math.abs(k.change).toFixed(1)}%
                  </span>
                </div>

                <div className="mt-4 font-mono text-3xl font-light tracking-tighter text-white sm:text-4xl">
                  <AnimatedCounter
                    value={k.value}
                    decimals={k.unit === "percent" ? 1 : 0}
                    format={(n) => fmt(n, k.unit)}
                  />
                </div>

                <div className="mt-3 h-12 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="kpi-grad-cyan" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.55} />
                          <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="kpi-grad-violet" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.55} />
                          <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="kpi-grad-rose" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f43f5e" stopOpacity={0.55} />
                          <stop offset="100%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="kpi-grad-emerald" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#10b981" stopOpacity={0.55} />
                          <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="y"
                        stroke={accent.stroke}
                        strokeWidth={2}
                        fill={accent.fill}
                        isAnimationActive
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                  <span>vs prev period</span>
                  <span className={accent.chip + " rounded border px-1.5 py-0.5"}>trend</span>
                </div>
              </motion.div>
            );
          })}
      </div>
    </section>
  );
};
