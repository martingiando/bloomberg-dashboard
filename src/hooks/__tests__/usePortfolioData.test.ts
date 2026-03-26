import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import { useHoldings, useNews, usePerformance } from "@/hooks/usePortfolioData";
import * as api from "@/services/api";

vi.mock("@/services/api", () => ({
  fetchPortfolios: vi.fn().mockResolvedValue([]),
  fetchHoldings: vi.fn().mockResolvedValue([
    {
      recordId: 1, portfolioId: 1, portfolioName: "Test",
      productId: 1, productName: "Test Stock", currency: "USD",
      assetClass: "Equity", region: "NA", subRegion: "US",
      sector: "Tech", subSector: "SW", productType: "Stock",
      exchangeName: "NASDAQ", contract: 100, position: 10000,
      weight: 0.5, averagePrice: 100, lastPrice: 110, lastCob: "2026-03-18",
    },
  ]),
  fetchNews: vi.fn().mockResolvedValue([
    {
      id: 1, portfolioId: 1, headline: "Test news",
      source: "Test", timestamp: "2026-03-18T10:00:00Z", sentiment: "positive",
    },
  ]),
  fetchPerformance: vi.fn().mockResolvedValue([
    {
      portfolioId: 1, cobDate: "2025-12-31", nav: 5000000,
      normalizedNav: 250, dtdChange: 0.01, mtdChange: 0.05,
      qtdChange: 0.15, ytdChange: 0.5,
    },
  ]),
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe("usePortfolioData polling", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("useHoldings refetches after 7 seconds", async () => {
    const wrapper = createWrapper();
    renderHook(() => useHoldings(1), { wrapper });

    // Wait for initial fetch
    await vi.waitFor(() => {
      expect(api.fetchHoldings).toHaveBeenCalledTimes(1);
    });

    // Advance past the refetch interval
    await vi.advanceTimersByTimeAsync(7500);

    await vi.waitFor(() => {
      expect(api.fetchHoldings).toHaveBeenCalledTimes(2);
    });
  });

  it("useNews refetches after 5 seconds", async () => {
    const wrapper = createWrapper();
    renderHook(() => useNews(1), { wrapper });

    await vi.waitFor(() => {
      expect(api.fetchNews).toHaveBeenCalledTimes(1);
    });

    await vi.advanceTimersByTimeAsync(5500);

    await vi.waitFor(() => {
      expect(api.fetchNews).toHaveBeenCalledTimes(2);
    });
  });

  it("usePerformance refetches after 10 seconds", async () => {
    const wrapper = createWrapper();
    renderHook(() => usePerformance(1), { wrapper });

    await vi.waitFor(() => {
      expect(api.fetchPerformance).toHaveBeenCalledTimes(1);
    });

    await vi.advanceTimersByTimeAsync(10500);

    await vi.waitFor(() => {
      expect(api.fetchPerformance).toHaveBeenCalledTimes(2);
    });
  });
});
