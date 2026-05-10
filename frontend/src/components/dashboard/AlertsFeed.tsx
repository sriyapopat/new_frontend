import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import type { AlertItem, RiskLevel } from "@/services/mockData";
import { fetchAlerts } from "@/services/api";

const SEVERITY_STYLES: Record<RiskLevel, { dot: string; chip: string; border: string }> = {
  high: {
    dot: "bg-rose-500 text-rose-500",
    chip: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    border: "border-rose-500/20",
  },
  medium: {
    dot: "bg-amber-400 text-amber-400",
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    border: "border-amber-500/15",
  },
  low: {
    dot: "bg-emerald-400 text-emerald-400",
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    border: "border-emerald-500/15",
  },
};

const fromNow = (iso: string) => {
  const d = Date.now() - new Date(iso).getTime();
  const m = Math.floor(d / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

export const AlertsFeed = () => {
  const [items, setItems] = useState<AlertItem[] | null>(null);

  useEffect(() => {
    fetchAlerts().then(setItems);
  }, []);

  return (
    <div
      className="flex h-full flex-col rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="alerts-feed"
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-rose-400" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Live Alerts
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">Activity feed</h3>
        </div>
        <button
          className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-zinc-300 hover:bg-white/10"
          data-testid="alerts-view-all"
        >
          View all <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>

      <div className="space-y-2 overflow-y-auto pr-1" style={{ maxHeight: 420 }}>
        {!items &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="shimmer h-16 rounded-xl" />
          ))}

        <AnimatePresence>
          {items?.map((a, i) => {
            const s = SEVERITY_STYLES[a.severity];
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className={`rounded-xl border bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04] ${s.border}`}
                data-testid={`alert-item-${i}`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative mt-1.5 h-2 w-2">
                    <span className={`absolute inset-0 rounded-full ${s.dot.split(" ")[0]}`} />
                    {a.severity === "high" && (
                      <span className={`radar absolute inset-0 ${s.dot.split(" ")[1]}`} />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="truncate text-sm font-medium text-white">
                        {a.title}
                      </div>
                      <span
                        className={`rounded-full border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${s.chip}`}
                      >
                        {a.severity}
                      </span>
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs text-zinc-400">
                      {a.description}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                      <span>{a.source}</span>
                      <span>{fromNow(a.timestamp)}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};
