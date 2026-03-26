import { memo, useCallback, useEffect, useState } from "react";
import { Sun, Moon, Keyboard, Download, Image, FileText, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDashboardStore } from "@/stores/dashboardStore";
import { useTheme } from "@/hooks/useTheme";
import { useExport } from "@/hooks/useExport";
import { portfolios } from "@/data/mockData";

const Clock = memo(function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <time className="text-sm text-text-muted tabular-nums">
      {time.toLocaleTimeString("en-US", { hour12: false })}
    </time>
  );
});

export function Header() {
  const selectedPortfolioId = useDashboardStore((s) => s.selectedPortfolioId);
  const setSelectedPortfolioId = useDashboardStore((s) => s.setSelectedPortfolioId);
  const theme = useTheme((s) => s.theme);
  const toggleTheme = useTheme((s) => s.toggleTheme);
  const { exportElement, isExporting } = useExport();
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showExport, setShowExport] = useState(false);

  const handlePortfolioChange = useCallback(
    (val: string | null) => {
      if (val !== null) setSelectedPortfolioId(Number(val));
    },
    [setSelectedPortfolioId]
  );

  const portfolioSelect = (
    <Select
      value={String(selectedPortfolioId)}
      onValueChange={handlePortfolioChange}
    >
      <SelectTrigger className="w-full sm:w-70 bg-bg-widget border-border-widget text-text-primary">
        <SelectValue placeholder="Select portfolio">
          {portfolios.find((p) => p.portfolioId === selectedPortfolioId)?.portfolioName ?? "Select portfolio"}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="bg-bg-widget border-border-widget">
        {portfolios.map((p) => (
          <SelectItem
            key={p.portfolioId}
            value={String(p.portfolioId)}
            className="text-text-primary focus:bg-border-widget focus:text-text-primary"
          >
            {p.portfolioName} ({p.currency})
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );

  const actionButtons = (
    <div className="flex items-center gap-2 sm:gap-4" data-export-ignore>
      <div className="relative">
        <button
          onClick={() => setShowShortcuts((s) => !s)}
          className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-md hover:bg-border-widget/50"
          title="Keyboard shortcuts"
        >
          <Keyboard size={16} />
        </button>
        {showShortcuts && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowShortcuts(false)}
            />
            <div className="absolute right-0 top-full mt-2 z-50 w-52 bg-bg-widget border border-border-widget rounded-lg shadow-lg p-3">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2">
                Shortcuts
              </p>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-text-muted">Portfolio 1</span>
                  <kbd className="px-1.5 py-0.5 bg-border-widget/50 rounded text-text-primary text-[10px]">1</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Portfolio 2</span>
                  <kbd className="px-1.5 py-0.5 bg-border-widget/50 rounded text-text-primary text-[10px]">2</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Toggle theme</span>
                  <kbd className="px-1.5 py-0.5 bg-border-widget/50 rounded text-text-primary text-[10px]">D</kbd>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-muted">Restore widgets</span>
                  <kbd className="px-1.5 py-0.5 bg-border-widget/50 rounded text-text-primary text-[10px]">Esc</kbd>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <div className="relative">
        <button
          onClick={() => setShowExport((s) => !s)}
          disabled={isExporting}
          className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-md hover:bg-border-widget/50 disabled:opacity-50"
          title="Export dashboard"
        >
          {isExporting ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
        </button>
        {showExport && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowExport(false)}
            />
            <div className="absolute right-0 top-full mt-2 z-50 w-44 bg-bg-widget border border-border-widget rounded-lg shadow-lg p-2">
              <p className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1.5 px-2">
                Export Dashboard
              </p>
              <button
                onClick={() => {
                  setShowExport(false);
                  const el = document.getElementById("dashboard-grid");
                  exportElement(el, "dashboard", "png");
                }}
                className="flex items-center gap-2 w-full px-2 py-1.5 text-xs text-text-primary hover:bg-border-widget/50 rounded transition-colors"
              >
                <Image size={13} />
                Save as PNG
              </button>
              <button
                onClick={() => {
                  setShowExport(false);
                  const el = document.getElementById("dashboard-grid");
                  exportElement(el, "dashboard", "pdf");
                }}
                className="flex items-center gap-2 w-full px-2 py-1.5 text-xs text-text-primary hover:bg-border-widget/50 rounded transition-colors"
              >
                <FileText size={13} />
                Print / PDF
              </button>
            </div>
          </>
        )}
      </div>
      <button
        onClick={toggleTheme}
        className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-md hover:bg-border-widget/50"
        title={theme === "dark" ? "Switch to light mode (D)" : "Switch to dark mode (D)"}
      >
        {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <Clock />
    </div>
  );

  return (
    <header className="px-4 sm:px-6 py-3 bg-bg-header border-b border-border-widget">
      {/* Desktop: single row */}
      <div className="hidden sm:flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
          <h1 className="text-lg font-bold text-text-primary tracking-wider uppercase">
            Bloomberg Dashboard
          </h1>
        </div>
        {portfolioSelect}
        {actionButtons}
      </div>

      {/* Mobile: two rows */}
      <div className="sm:hidden space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-accent-green animate-pulse" />
            <h1 className="text-base font-bold text-text-primary tracking-wider uppercase">
              Bloomberg Dashboard
            </h1>
          </div>
          {actionButtons}
        </div>
        {portfolioSelect}
      </div>
    </header>
  );
}
