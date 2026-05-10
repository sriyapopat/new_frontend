# Fraud Intelligence Dashboard — PRD

## Original Problem Statement
Build a clean modern Fraud Intelligence Dashboard using React + TypeScript + Tailwind.
Frontend only. Two pages: Login + Dashboard. Must include sidebar, top navbar, KPI cards,
charts, alerts section, transaction table, filters, transaction drawer/modal, pagination.
Must feel like an enterprise SOC / fraud detection command center with rich visual analytics.

## Architecture
- **Stack:** React 19 + TypeScript (CRA + craco), Tailwind, Recharts, react-router-dom v7,
  Context API, framer-motion, lucide-react, sonner.
- **No backend** — mock data lives in `src/services/mockData.ts`, exposed via async
  service layer in `src/services/api.ts` (swappable for a real REST API).
- **Folder structure:** `components/`, `pages/`, `context/`, `routes/`, `services/`.

## User Personas
- **SOC analyst (primary):** monitors live fraud signals, drills into flagged transactions.
- **Risk manager:** reviews vendor risk rankings and trends.

## Core Requirements (static)
- Hardcoded demo login: `admin@fraud.io` / `Demo@1234`.
- Dark mode default with a working light mode toggle (no jarring inversions).
- Glassmorphism cards, gradient analytics, glowing risk indicators, live pulses.
- Recharts dark-styled with custom tooltips and gradient fills.
- All interactive elements have `data-testid`.

## Implemented (2026-02)
- Auth context + protected routes (Login → Dashboard).
- Theme context with persistence (localStorage).
- Dashboard page with: hero analytics section, animated KPI counters with sparklines,
  fraud trends area chart, risk category donut, vendor risk stacked bar, risk heatmap,
  live alerts feed (with high-risk pulse), vendor ranking widget, transactions table
  with search/risk/status filters and pagination, transaction drawer modal with risk
  gauge and signal list.
- Skeleton loaders on every async section.
- Sidebar (collapsible) + Topbar (search, notifications, theme toggle, user menu).

## Backlog (P1/P2)
- P1: light theme polish (some cards still optimised for dark first).
- P1: filter by date range & vendor on transactions table.
- P1: CSV export from transactions table.
- P2: Real WebSocket-driven live alerts (currently static mock).
- P2: Detail pages for `/transactions`, `/alerts`, `/vendors` (currently sidebar items
  are decorative).

## Known Limitations
- Frontend-only; no persistence beyond localStorage for auth/theme.
- Mock data is deterministic, not streamed.
