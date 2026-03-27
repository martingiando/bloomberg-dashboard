# TheFlock Challenge

A Bloomberg-inspired financial dashboard built with React, TypeScript, and Vite. Features real-time portfolio monitoring, drag-and-drop widgets, tear-out multi-window support, and a professional dark/light theme.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-blue?logo=tailwindcss)

---

## Features

### Widgets

- **Portfolio Summary** -- NAV display with animated flash indicators, DTD/YTD performance badges, and interactive area chart with period selector (1M, 3M, 6M, YTD)
- **Asset Allocation** -- Donut chart breakdown by asset class with color-coded legend
- **Market News** -- Chronological news feed with sentiment indicators (positive/negative/neutral) and source attribution
- **Holdings** -- Sortable data table with real-time price updates, weight percentages, and color-coded P&L

### Tear-Out Windows

Pop out any widget into its own browser window. The parent and child windows stay in sync via `localStorage` events. Torn-out widgets show a "Detached" label with an animated indicator and automatically return when the window is closed or `Esc` is pressed.

### Responsive Grid

Drag-and-drop layout powered by React Grid Layout with three breakpoints (`lg`, `md`, `sm`). Widget positions and sizes persist across sessions via Zustand + localStorage.

### Theme System

Dark (Bloomberg-style) and light modes with full CSS variable theming. Toggle instantly with the `D` key or the header button.

### Export

Export individual widgets or the full dashboard as PNG (hi-DPI) or PDF via the header menu.

### Keyboard Shortcuts

| Key   | Action                |
| ----- | --------------------- |
| `1`   | Switch to Portfolio 1 |
| `2`   | Switch to Portfolio 2 |
| `D`   | Toggle theme          |
| `Esc` | Restore all widgets   |

---

## Tech Stack

| Layer            | Technology                                    |
| ---------------- | --------------------------------------------- |
| Framework        | React 19, TypeScript 5.9                      |
| Build            | Vite 8                                        |
| Styling          | Tailwind CSS 4, shadcn/ui, Lucide icons       |
| State            | Zustand (persisted), TanStack Query (polling)  |
| Layout           | React Grid Layout (responsive, drag & drop)   |
| Charts           | Recharts (AreaChart, PieChart)                |
| Shortcuts        | TanStack Hotkeys                              |
| Export           | html-to-image                                 |
| Testing          | Vitest, React Testing Library, jsdom          |

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Install & Run

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

---

## Project Structure

```
src/
├── components/
│   ├── layout/          # DashboardGrid, Header, WidgetWrapper
│   ├── widgets/         # SummaryWidget, AllocationWidget, NewsWidget, HoldingsWidget, skeletons
│   └── ui/              # badge, button, card, select, skeleton (shadcn)
├── hooks/               # usePortfolioData, useTheme, useTearOut, useExport, useKeyboardShortcuts, useChartTheme
├── stores/              # dashboardStore (Zustand)
├── services/            # api (mock fetch + jitter simulation)
├── lib/                 # calculations, utils (formatting)
├── types/               # TypeScript interfaces
├── data/                # mockData (2 portfolios, 100+ holdings, news, performance history)
├── App.tsx              # Main app entry
├── TearOutApp.tsx       # Tear-out window entry
└── index.css            # Tailwind config + theme variables
```

---

## How It Works

**Real-time simulation** -- TanStack Query polls mock APIs at 5-10 second intervals. Prices and NAV values drift realistically using bounded random walks, and the UI flashes green/red on value changes.

**Multi-window sync** -- Tearing out a widget opens a new browser window pointing to `tearout.html?widget=<id>`. The parent polls child windows every 500ms to detect closure. Portfolio selection syncs across all windows through `localStorage` storage events.

**Layout persistence** -- The Zustand store maintains separate grid layouts per breakpoint (`lg`, `md`, `sm`). Layouts survive page reloads. Torn-out widgets are automatically filtered from the grid and re-added when restored.

---
