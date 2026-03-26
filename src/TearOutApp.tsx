import { useEffect, useState } from "react";
import { SummaryWidget } from "@/components/widgets/SummaryWidget";
import { AllocationWidget } from "@/components/widgets/AllocationWidget";
import { NewsWidget } from "@/components/widgets/NewsWidget";
import { HoldingsWidget } from "@/components/widgets/HoldingsWidget";
import { useDashboardStore } from "@/stores/dashboardStore";
import type { WidgetId } from "@/types";

const WIDGET_MAP: Record<string, { title: string; component: React.ReactNode }> = {
  summary: { title: "Portfolio Summary", component: <SummaryWidget /> },
  allocation: { title: "Asset Allocation", component: <AllocationWidget /> },
  news: { title: "Market News", component: <NewsWidget /> },
  holdings: { title: "Holdings", component: <HoldingsWidget /> },
};

function useStorageSync() {
  const setSelectedPortfolioId = useDashboardStore((s) => s.setSelectedPortfolioId);
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    // Read initial state from localStorage (written by Zustand persist in main window)
    try {
      const stored = localStorage.getItem("bloomberg-dashboard");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.state?.selectedPortfolioId) {
          setSelectedPortfolioId(parsed.state.selectedPortfolioId);
        }
      }
    } catch {
      // ignore parse errors
    }
    setSynced(true);

    // Listen for changes from the main window
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== "bloomberg-dashboard" || !e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (parsed.state?.selectedPortfolioId) {
          setSelectedPortfolioId(parsed.state.selectedPortfolioId);
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [setSelectedPortfolioId]);

  return synced;
}

interface TearOutAppProps {
  widgetId: string;
}

export function TearOutApp({ widgetId }: TearOutAppProps) {
  const synced = useStorageSync();
  const config = WIDGET_MAP[widgetId as WidgetId];

  useEffect(() => {
    if (config) {
      document.title = `${config.title} - Bloomberg Dashboard`;
    }
  }, [config]);

  if (!config) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center text-text-muted">
        Unknown widget: {widgetId}
      </div>
    );
  }

  if (!synced) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center text-text-muted text-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      <header className="flex items-center justify-between px-4 py-2 bg-bg-header border-b border-border-widget">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
          <h1 className="text-xs font-semibold uppercase tracking-widest text-text-muted">
            {config.title}
          </h1>
        </div>
        <span className="text-[10px] text-text-muted">Detached</span>
      </header>
      <div className="flex-1 p-4">
        {config.component}
      </div>
    </div>
  );
}
