import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import {
  Building2,
  Clock,
  CreditCard,
  Globe2,
  Mail,
  MapPin,
  ShieldAlert,
  User,
  X,
  Zap,
} from "lucide-react";
import type { RiskLevel, Transaction, TxStatus } from "@/services/mockData";

type Props = {
  transaction: Transaction | null;
  open: boolean;
  onClose: () => void;
};

const RISK_STYLE: Record<RiskLevel, { chip: string; ring: string; glow: string }> = {
  high: {
    chip: "border-rose-500/30 bg-rose-500/10 text-rose-300",
    ring: "ring-rose-500/30",
    glow: "shadow-[0_0_60px_-15px_rgba(244,63,94,0.55)]",
  },
  medium: {
    chip: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    ring: "ring-amber-500/30",
    glow: "shadow-[0_0_60px_-15px_rgba(245,158,11,0.5)]",
  },
  low: {
    chip: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    ring: "ring-emerald-500/30",
    glow: "shadow-[0_0_60px_-15px_rgba(16,185,129,0.45)]",
  },
};

const STATUS_STYLE: Record<TxStatus, string> = {
  blocked: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  flagged: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  review: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  approved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const fmtAmount = (n: number, ccy: string) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: ccy, maximumFractionDigits: 0 }).format(n);

export const TransactionDrawer = ({ transaction, open, onClose }: Props) => {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && transaction && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            data-testid="tx-drawer-backdrop"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 26, stiffness: 240 }}
            className="fixed right-0 top-0 z-50 h-full w-full overflow-y-auto border-l border-white/10 bg-zinc-950/95 p-6 shadow-2xl backdrop-blur-2xl sm:max-w-xl"
            data-testid="tx-drawer"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                  Transaction detail
                </div>
                <div className="mt-1 font-mono text-base text-zinc-100">{transaction.id}</div>
              </div>
              <button
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                aria-label="Close drawer"
                data-testid="tx-drawer-close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Hero summary */}
            <div
              className={`relative mt-5 overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/60 p-5 ${RISK_STYLE[transaction.risk].glow}`}
            >
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    Amount
                  </div>
                  <div className="mt-1 font-mono text-4xl font-light tracking-tighter text-white">
                    {fmtAmount(transaction.amount, transaction.currency)}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${RISK_STYLE[transaction.risk].chip}`}
                    >
                      {transaction.risk} · {transaction.riskScore}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${STATUS_STYLE[transaction.status]}`}
                    >
                      {transaction.status}
                    </span>
                  </div>
                </div>

                {/* Risk gauge */}
                <RiskGauge value={transaction.riskScore} risk={transaction.risk} />
              </div>
            </div>

            {/* Meta grid */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Meta icon={User} label="Customer" value={transaction.customer} />
              <Meta icon={Mail} label="Email" value={transaction.customerEmail} mono />
              <Meta icon={Building2} label="Vendor" value={transaction.vendor} />
              <Meta icon={CreditCard} label="Method" value={transaction.paymentMethod} />
              <Meta icon={MapPin} label="Country" value={`${transaction.country} (${transaction.countryCode})`} />
              <Meta icon={Globe2} label="IP" value={transaction.ip} mono />
              <Meta icon={Zap} label="Device" value={transaction.device} mono />
              <Meta
                icon={Clock}
                label="Timestamp"
                value={new Date(transaction.timestamp).toLocaleString()}
              />
            </div>

            {/* Reasons */}
            <div className="mt-5 rounded-2xl border border-white/5 bg-zinc-900/60 p-5">
              <div className="mb-3 flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 text-rose-300" />
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  Risk signals
                </div>
              </div>
              <ul className="space-y-2">
                {transaction.reasons.map((r, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2 text-sm text-zinc-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-400" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-6 flex items-center gap-3">
              <button
                className="flex-1 rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-white"
                data-testid="tx-drawer-approve"
              >
                Approve
              </button>
              <button
                className="flex-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm font-medium text-rose-200 hover:bg-rose-500/20"
                data-testid="tx-drawer-block"
              >
                Block & report
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

const Meta = ({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: any;
  label: string;
  value: string;
  mono?: boolean;
}) => (
  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
      <Icon className="h-3.5 w-3.5" />
      {label}
    </div>
    <div className={`mt-1.5 truncate text-sm text-zinc-100 ${mono ? "font-mono" : ""}`}>{value}</div>
  </div>
);

const RiskGauge = ({ value, risk }: { value: number; risk: RiskLevel }) => {
  const dash = 200; // stroke-dasharray length (approx)
  const offset = dash - (dash * value) / 100;
  const color = risk === "high" ? "#f43f5e" : risk === "medium" ? "#f59e0b" : "#10b981";
  return (
    <div className="relative grid h-24 w-24 place-items-center">
      <svg width="96" height="96" viewBox="0 0 96 96" className="-rotate-90">
        <circle
          cx="48"
          cy="48"
          r="32"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="6"
          fill="none"
        />
        <circle
          cx="48"
          cy="48"
          r="32"
          stroke={color}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={dash}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-mono text-xl font-light text-white">{value}</div>
        <div className="font-mono text-[9px] uppercase tracking-widest text-zinc-500">score</div>
      </div>
    </div>
  );
};
