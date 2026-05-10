import {
  Activity,
  AlertTriangle,
  ChevronLeft,
  Database,
  Gauge,
  LayoutDashboard,
  LifeBuoy,
  Network,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

type SidebarProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

const NAV = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, active: true },
  { id: "transactions", label: "Transactions", icon: Activity },
  { id: "alerts", label: "Alerts", icon: AlertTriangle, badge: "12" },
  { id: "vendors", label: "Vendors", icon: Network },
  { id: "customers", label: "Customers", icon: Users },
  { id: "rules", label: "Rules engine", icon: Gauge },
  { id: "data", label: "Data sources", icon: Database },
];

const SECONDARY = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "support", label: "Support", icon: LifeBuoy },
];

export const Sidebar = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) => {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          aria-hidden
        />
      )}

      <aside
        data-testid="sidebar"
        className={[
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/5 bg-zinc-950/85 backdrop-blur-xl transition-all duration-300",
          "lg:sticky lg:top-0 lg:h-screen",
          collapsed ? "lg:w-[76px]" : "lg:w-64",
          mobileOpen ? "w-64 translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/5 px-4">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 shadow-[0_0_18px_-2px_rgba(34,211,238,0.55)]">
              <ShieldCheck className="h-4 w-4 text-zinc-950" strokeWidth={2.5} />
            </div>
            {!collapsed && (
              <div>
                <div className="text-sm font-semibold text-white">
                  Fraud<span className="text-cyan-400">.</span>Intel
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                  v 4.2 · soc
                </div>
              </div>
            )}
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-white/5 hover:text-zinc-100 lg:hidden"
            aria-label="Close sidebar"
            data-testid="sidebar-mobile-close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <div className="px-2 pb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
            {!collapsed && "Navigation"}
          </div>
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.id}>
                <button
                  data-testid={`sidebar-nav-${item.id}`}
                  className={[
                    "group relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all",
                    item.active
                      ? "bg-white/5 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100",
                  ].join(" ")}
                >
                  {item.active && (
                    <span className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-r bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.85)]" />
                  )}
                  <item.icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-1.5 py-0.5 font-mono text-[10px] text-rose-300">
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 px-2 pb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-600">
            {!collapsed && "Workspace"}
          </div>
          <ul className="space-y-1">
            {SECONDARY.map((item) => (
              <li key={item.id}>
                <button
                  data-testid={`sidebar-nav-${item.id}`}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-zinc-400 transition-all hover:bg-white/5 hover:text-zinc-100"
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                  {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Live status pill */}
        {!collapsed && (
          <div className="mx-3 mb-3 rounded-xl border border-white/5 bg-gradient-to-br from-emerald-500/10 to-cyan-500/5 p-3">
            <div className="flex items-center gap-2">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <div className="text-xs font-medium text-emerald-300">Engine online</div>
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-zinc-500">
              Throughput: 14.2k tx/s
            </div>
          </div>
        )}

        {/* Collapse toggle (desktop) */}
        <button
          onClick={onToggleCollapse}
          className="hidden h-10 items-center justify-center border-t border-white/5 text-xs text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-200 lg:flex"
          data-testid="sidebar-collapse-toggle"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`}
          />
          {!collapsed && <span className="ml-2">Collapse</span>}
        </button>
      </aside>
    </>
  );
};
