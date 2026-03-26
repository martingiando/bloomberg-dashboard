import type { Holding, PerformanceEntry, Portfolio, PortfolioSummary, AllocationSlice } from "@/types";

const ASSET_CLASS_COLORS: Record<string, string> = {
  Equity: "#4fc3f7",
  "Fixed Income": "#ffb74d",
  Cash: "#81c784",
};

export function computeNavFromHoldings(holdings: Holding[]): number {
  return holdings.reduce((sum, h) => sum + h.position, 0);
}

export function computeAllocation(holdings: Holding[]): AllocationSlice[] {
  const grouped = new Map<string, number>();

  for (const h of holdings) {
    const current = grouped.get(h.assetClass) ?? 0;
    grouped.set(h.assetClass, current + h.weight);
  }

  return Array.from(grouped.entries()).map(([assetClass, weight]) => ({
    assetClass,
    weight,
    color: ASSET_CLASS_COLORS[assetClass] ?? "#9e9e9e",
  }));
}

export function buildPortfolioSummary(
  portfolio: Portfolio,
  holdings: Holding[],
  performance: PerformanceEntry[]
): PortfolioSummary {
  const hasPerformanceData = performance.length > 0;
  const lastPerf = performance[performance.length - 1];

  return {
    portfolioId: portfolio.portfolioId,
    portfolioName: portfolio.portfolioName,
    currency: portfolio.currency,
    nav: hasPerformanceData ? lastPerf.nav : computeNavFromHoldings(holdings),
    dtdChange: hasPerformanceData ? lastPerf.dtdChange : 0,
    ytdChange: hasPerformanceData ? lastPerf.ytdChange : 0,
    hasPerformanceData,
  };
}
