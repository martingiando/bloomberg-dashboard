import { useHotkey } from "@tanstack/react-hotkeys";
import { useDashboardStore } from "@/stores/dashboardStore";
import { useTheme } from "@/hooks/useTheme";
import { portfolios } from "@/data/mockData";

export function useKeyboardShortcuts() {
  const setSelectedPortfolioId = useDashboardStore(
    (s) => s.setSelectedPortfolioId
  );
  const toggleTheme = useTheme((s) => s.toggleTheme);

  useHotkey("1", () => {
    if (portfolios[0]) setSelectedPortfolioId(portfolios[0].portfolioId);
  });

  useHotkey("2", () => {
    if (portfolios[1]) setSelectedPortfolioId(portfolios[1].portfolioId);
  });

  // Read directly from store to always get current torn-out widgets
  useHotkey("Escape", () => {
    const { tornOutWidgets, tearIn } = useDashboardStore.getState();
    for (const widgetId of [...tornOutWidgets]) {
      tearIn(widgetId);
    }
  });

  useHotkey("D", () => {
    toggleTheme();
  });
}
