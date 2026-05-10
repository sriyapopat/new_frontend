import { ReactNode } from "react";

type Props = {
  active?: boolean;
  payload?: any[];
  label?: string;
  formatter?: (v: number, name: string) => ReactNode;
  unit?: string;
};

export const ChartTooltip = ({ active, payload, label, formatter, unit = "" }: Props) => {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-zinc-900/95 p-3 shadow-xl backdrop-blur-md">
      {label && (
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((p) => (
          <div key={p.dataKey ?? p.name} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: p.color || p.fill || "#06b6d4" }}
            />
            <span className="capitalize text-zinc-400">{p.name}</span>
            <span className="ml-auto font-mono text-zinc-100">
              {formatter ? formatter(p.value, p.name) : `${p.value?.toLocaleString()}${unit}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
