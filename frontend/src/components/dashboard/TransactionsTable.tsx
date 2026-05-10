import { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
} from "lucide-react";
import type { Transaction, RiskLevel, TxStatus } from "@/services/mockData";
import { fetchTransactions } from "@/services/api";

type Props = {
  onSelect: (tx: Transaction) => void;
};

const RISKS: RiskLevel[] = ["high", "medium", "low"];
const STATUSES: TxStatus[] = ["blocked", "flagged", "review", "approved"];

const RISK_STYLE: Record<RiskLevel, string> = {
  high: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const STATUS_STYLE: Record<TxStatus, string> = {
  blocked: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  flagged: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  review: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  approved: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
};

const fmtAmount = (n: number, ccy: string) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency: ccy, maximumFractionDigits: 0 }).format(n);

const PAGE_SIZE = 8;

export const TransactionsTable = ({ onSelect }: Props) => {
  const [data, setData] = useState<Transaction[] | null>(null);
  const [search, setSearch] = useState("");
  const [risk, setRisk] = useState<RiskLevel | "all">("all");
  const [status, setStatus] = useState<TxStatus | "all">("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTransactions().then(setData);
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const s = search.trim().toLowerCase();
    return data.filter((t) => {
      if (risk !== "all" && t.risk !== risk) return false;
      if (status !== "all" && t.status !== status) return false;
      if (!s) return true;
      return (
        t.id.toLowerCase().includes(s) ||
        t.customer.toLowerCase().includes(s) ||
        t.vendor.toLowerCase().includes(s) ||
        t.country.toLowerCase().includes(s) ||
        t.customerEmail.toLowerCase().includes(s)
      );
    });
  }, [data, search, risk, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const slice = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div
      className="rounded-2xl border border-white/5 bg-zinc-900/60 p-6 backdrop-blur-xl"
      data-testid="transactions-table"
    >
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
              Transactions
            </div>
          </div>
          <h3 className="mt-1 text-lg font-medium text-white">
            Recent activity{" "}
            <span className="ml-1 font-mono text-sm text-zinc-500">
              · {filtered.length} results
            </span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search id, customer, vendor…"
              className="w-72 rounded-lg border border-white/10 bg-zinc-950 py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
              data-testid="transactions-search"
            />
          </div>

          <FilterSelect
            label="Risk"
            value={risk}
            onChange={(v) => {
              setRisk(v as any);
              setPage(1);
            }}
            options={[{ value: "all", label: "All risks" }, ...RISKS.map((r) => ({ value: r, label: r }))]}
            testId="filter-risk"
          />
          <FilterSelect
            label="Status"
            value={status}
            onChange={(v) => {
              setStatus(v as any);
              setPage(1);
            }}
            options={[{ value: "all", label: "All statuses" }, ...STATUSES.map((s) => ({ value: s, label: s }))]}
            testId="filter-status"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-separate border-spacing-0">
          <thead>
            <tr className="text-left">
              {["Transaction", "Customer", "Vendor", "Country", "Amount", "Risk", "Status", "Time"].map(
                (h) => (
                  <th
                    key={h}
                    className="border-b border-white/5 bg-zinc-950/40 px-3 py-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {!data &&
              Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} className="border-b border-white/5 px-3 py-3">
                      <div className="shimmer h-4 w-full rounded" />
                    </td>
                  ))}
                </tr>
              ))}
            {data && slice.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="border-b border-white/5 px-3 py-12 text-center text-sm text-zinc-500"
                >
                  No transactions match these filters.
                </td>
              </tr>
            )}
            {slice.map((t) => (
              <tr
                key={t.id}
                onClick={() => onSelect(t)}
                className="cursor-pointer transition-colors hover:bg-white/[0.04]"
                data-testid={`tx-row-${t.id}`}
              >
                <td className="border-b border-white/5 px-3 py-3">
                  <div className="font-mono text-xs text-zinc-200">{t.id}</div>
                  <div className="font-mono text-[10px] text-zinc-500">
                    {t.paymentMethod} · {t.category}
                  </div>
                </td>
                <td className="border-b border-white/5 px-3 py-3">
                  <div className="text-sm text-zinc-100">{t.customer}</div>
                  <div className="text-xs text-zinc-500">{t.customerEmail}</div>
                </td>
                <td className="border-b border-white/5 px-3 py-3 text-sm text-zinc-200">
                  {t.vendor}
                </td>
                <td className="border-b border-white/5 px-3 py-3">
                  <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                    {t.countryCode}
                  </span>{" "}
                  <span className="text-xs text-zinc-400">{t.country}</span>
                </td>
                <td className="border-b border-white/5 px-3 py-3 font-mono text-sm text-zinc-100">
                  {fmtAmount(t.amount, t.currency)}
                </td>
                <td className="border-b border-white/5 px-3 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${RISK_STYLE[t.risk]}`}
                  >
                    {t.risk === "high" && (
                      <span className="relative inline-flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-400" />
                      </span>
                    )}
                    {t.risk}
                    <span className="font-mono text-[10px] opacity-70">· {t.riskScore}</span>
                  </span>
                </td>
                <td className="border-b border-white/5 px-3 py-3">
                  <span
                    className={`inline-flex rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${STATUS_STYLE[t.status]}`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="border-b border-white/5 px-3 py-3 font-mono text-[11px] text-zinc-400">
                  {new Date(t.timestamp).toLocaleString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {data && filtered.length > 0 && (
        <div className="mt-5 flex items-center justify-between">
          <div className="font-mono text-[11px] text-zinc-500">
            Page {safePage} of {totalPages} · showing {slice.length} of {filtered.length}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="grid h-8 w-8 place-items-center rounded-md border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/10 disabled:opacity-40"
              aria-label="Previous page"
              data-testid="page-prev"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages })
              .map((_, i) => i + 1)
              .slice(Math.max(0, safePage - 3), Math.max(0, safePage - 3) + 5)
              .map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`min-w-8 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                    p === safePage
                      ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                      : "border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
                  }`}
                  data-testid={`page-${p}`}
                >
                  {p}
                </button>
              ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="grid h-8 w-8 place-items-center rounded-md border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:bg-white/10 disabled:opacity-40"
              aria-label="Next page"
              data-testid="page-next"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const FilterSelect = ({
  label,
  value,
  onChange,
  options,
  testId,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
  testId: string;
}) => {
  return (
    <div className="relative">
      <Filter className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-white/10 bg-zinc-950 py-2 pl-7 pr-7 text-sm capitalize text-zinc-100 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
        aria-label={label}
        data-testid={testId}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-zinc-900">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
};
