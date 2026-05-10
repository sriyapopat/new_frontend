import { Bell, LogOut, Menu, Moon, Search, Sun } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useState } from "react";

type Props = {
  onOpenMobileSidebar: () => void;
};

export const Topbar = ({ onOpenMobileSidebar }: Props) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header
      data-testid="topbar"
      className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/5 bg-zinc-950/75 px-4 backdrop-blur-xl sm:px-6 lg:px-8"
    >
      <button
        onClick={onOpenMobileSidebar}
        className="rounded-md p-2 text-zinc-400 hover:bg-white/5 hover:text-zinc-100 lg:hidden"
        aria-label="Open sidebar"
        data-testid="topbar-mobile-menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden flex-col leading-tight md:flex">
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">
          Operations
        </div>
        <div className="text-sm font-medium text-zinc-100">Overview</div>
      </div>

      {/* Search */}
      <div className="ml-auto flex flex-1 items-center justify-end gap-2 sm:ml-6 sm:max-w-xl">
        <div className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            placeholder="Search transactions, customers, vendors…"
            className="w-full rounded-lg border border-white/5 bg-white/5 py-2 pl-9 pr-12 text-sm text-zinc-100 placeholder-zinc-500 focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/40"
            data-testid="topbar-search-input"
          />
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/5 bg-white/5 text-zinc-300 transition-colors hover:bg-white/10"
          aria-label="Toggle theme"
          data-testid="topbar-theme-toggle"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-white/5 bg-white/5 text-zinc-300 transition-colors hover:bg-white/10"
          aria-label="Notifications"
          data-testid="topbar-notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-rose-500 font-mono text-[9px] text-white shadow-[0_0_10px_rgba(244,63,94,0.6)]">
            5
          </span>
        </button>

        <div className="ml-1 hidden h-8 w-px bg-white/5 sm:block" />

        <div className="relative">
          <button
            onClick={() => setShowMenu((v) => !v)}
            className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-white/5 py-1 pl-1 pr-2.5 hover:bg-white/10"
            data-testid="topbar-user-menu"
          >
            <img
              src={user?.avatar}
              alt={user?.name}
              className="h-7 w-7 rounded-md object-cover ring-1 ring-white/10"
            />
            <div className="hidden text-left sm:block">
              <div className="text-xs font-medium leading-tight text-zinc-100">
                {user?.name}
              </div>
              <div className="font-mono text-[10px] leading-tight text-zinc-500">
                {user?.role}
              </div>
            </div>
          </button>

          {showMenu && (
            <div
              className="absolute right-0 mt-2 w-56 rounded-xl border border-white/10 bg-zinc-900/95 p-1.5 shadow-2xl backdrop-blur-xl"
              data-testid="topbar-user-dropdown"
            >
              <div className="border-b border-white/5 px-3 py-2.5">
                <div className="text-xs text-zinc-400">Signed in as</div>
                <div className="truncate text-sm font-medium text-zinc-100">
                  {user?.email}
                </div>
              </div>
              <button
                onClick={logout}
                className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-300 hover:bg-rose-500/10"
                data-testid="topbar-logout-button"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
