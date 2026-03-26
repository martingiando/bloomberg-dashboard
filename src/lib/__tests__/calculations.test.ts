import { describe, it, expect } from "vitest";
import {
  computeNavFromHoldings,
  computeAllocation,
  buildPortfolioSummary,
} from "@/lib/calculations";
import type { Holding, PerformanceEntry, Portfolio } from "@/types";

const portfolio1: Portfolio = {
  portfolioId: 1,
  portfolioName: "US Growth Portfolio",
  portfolioDesc: "Tech-heavy growth portfolio",
  riskProfileId: 1,
  userId: 3,
  isActive: true,
  isReal: true,
  isAggregated: false,
  currency: "USD",
  cash: 10072675.09,
  realizedPnl: 0,
  updateDate: "2025-09-09T05:56:32Z",
};

const portfolio2: Portfolio = {
  portfolioId: 2,
  portfolioName: "Asia Income Portfolio",
  portfolioDesc: "Dividend and income-focused",
  riskProfileId: 1,
  userId: 3,
  isActive: true,
  isReal: true,
  isAggregated: false,
  currency: "SGD",
  cash: 62636.3,
  realizedPnl: 0,
  updateDate: "2025-09-18T08:24:49Z",
};

const holdingsP2: Holding[] = [
  {
    recordId: 6, portfolioId: 2, portfolioName: "Asia Income Portfolio",
    productId: 2001, productName: "DBS Group", currency: "SGD",
    assetClass: "Equity", region: "Asia", subRegion: "Singapore",
    sector: "Financials", subSector: "Banks", productType: "Stock",
    exchangeName: "SGX", contract: 10000, position: 320000, weight: 0.25,
    averagePrice: 30, lastPrice: 32, lastCob: "2026-03-18",
  },
  {
    recordId: 7, portfolioId: 2, portfolioName: "Asia Income Portfolio",
    productId: 2002, productName: "CapitaLand", currency: "SGD",
    assetClass: "Equity", region: "Asia", subRegion: "Singapore",
    sector: "Real Estate", subSector: "REIT", productType: "Stock",
    exchangeName: "SGX", contract: 20000, position: 400000, weight: 0.30,
    averagePrice: 1.9, lastPrice: 2.0, lastCob: "2026-03-18",
  },
  {
    recordId: 8, portfolioId: 2, portfolioName: "Asia Income Portfolio",
    productId: 2003, productName: "Tencent Holdings", currency: "HKD",
    assetClass: "Equity", region: "Asia", subRegion: "China",
    sector: "Communication Services", subSector: "Internet", productType: "Stock",
    exchangeName: "HKEX", contract: 500, position: 350000, weight: 0.27,
    averagePrice: 350, lastPrice: 370, lastCob: "2026-03-18",
  },
  {
    recordId: 9, portfolioId: 2, portfolioName: "Asia Income Portfolio",
    productId: 2004, productName: "SG Gov Bond 2030", currency: "SGD",
    assetClass: "Fixed Income", region: "Asia", subRegion: "Singapore",
    sector: "Government", subSector: "Bonds", productType: "Bond",
    exchangeName: null, contract: 100000, position: 200000, weight: 0.15,
    averagePrice: 100, lastPrice: 101, lastCob: "2026-03-18",
  },
  {
    recordId: 10, portfolioId: 2, portfolioName: "Asia Income Portfolio",
    productId: 2005, productName: "Cash SGD", currency: "SGD",
    assetClass: "Cash", region: "Asia", subRegion: "Singapore",
    sector: "Cash", subSector: "Cash", productType: "Cash",
    exchangeName: null, contract: 80000, position: 80000, weight: 0.03,
    averagePrice: 1, lastPrice: 1, lastCob: "2026-03-18",
  },
];

const performanceP1: PerformanceEntry[] = [
  {
    portfolioId: 1, cobDate: "2025-12-30", nav: 5305000,
    normalizedNav: 252.62, dtdChange: 0.0095,
    mtdChange: 0.2857, qtdChange: 1.5262, ytdChange: 1.5262,
  },
  {
    portfolioId: 1, cobDate: "2025-12-31", nav: 5325000,
    normalizedNav: 253.57, dtdChange: 0.0095,
    mtdChange: 0.2952, qtdChange: 1.5357, ytdChange: 1.5357,
  },
];

describe("computeNavFromHoldings", () => {
  it("sums all holding positions for portfolio 2", () => {
    const nav = computeNavFromHoldings(holdingsP2);
    expect(nav).toBe(1350000);
  });

  it("returns 0 for empty holdings", () => {
    expect(computeNavFromHoldings([])).toBe(0);
  });
});

describe("computeAllocation", () => {
  it("groups portfolio 2 holdings by asset class", () => {
    const slices = computeAllocation(holdingsP2);
    expect(slices).toHaveLength(3);

    const equity = slices.find((s) => s.assetClass === "Equity");
    expect(equity).toBeDefined();
    expect(equity!.weight).toBeCloseTo(0.82, 2);
    expect(equity!.color).toBe("#4fc3f7");

    const fixedIncome = slices.find((s) => s.assetClass === "Fixed Income");
    expect(fixedIncome).toBeDefined();
    expect(fixedIncome!.weight).toBeCloseTo(0.15, 2);

    const cash = slices.find((s) => s.assetClass === "Cash");
    expect(cash).toBeDefined();
    expect(cash!.weight).toBeCloseTo(0.03, 2);
  });

  it("returns empty array for no holdings", () => {
    expect(computeAllocation([])).toHaveLength(0);
  });
});

describe("buildPortfolioSummary", () => {
  it("uses last performance entry for portfolio with performance data", () => {
    const summary = buildPortfolioSummary(portfolio1, [], performanceP1);
    expect(summary.nav).toBe(5325000);
    expect(summary.dtdChange).toBe(0.0095);
    expect(summary.ytdChange).toBe(1.5357);
    expect(summary.hasPerformanceData).toBe(true);
    expect(summary.currency).toBe("USD");
  });

  it("falls back to holdings NAV when no performance data", () => {
    const summary = buildPortfolioSummary(portfolio2, holdingsP2, []);
    expect(summary.nav).toBe(1350000);
    expect(summary.dtdChange).toBe(0);
    expect(summary.ytdChange).toBe(0);
    expect(summary.hasPerformanceData).toBe(false);
    expect(summary.currency).toBe("SGD");
  });
});
