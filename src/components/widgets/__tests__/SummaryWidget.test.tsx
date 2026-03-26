import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SummaryWidget } from "@/components/widgets/SummaryWidget";
import { useDashboardStore } from "@/stores/dashboardStore";

vi.mock("@/services/api", () => ({
  fetchPortfolios: vi.fn().mockResolvedValue([
    {
      portfolioId: 1,
      portfolioName: "US Growth Portfolio",
      portfolioDesc: "",
      riskProfileId: 1,
      userId: 3,
      isActive: true,
      isReal: true,
      isAggregated: false,
      currency: "USD",
      cash: 10072675.09,
      realizedPnl: 0,
      updateDate: "2025-09-09T05:56:32Z",
    },
    {
      portfolioId: 2,
      portfolioName: "Asia Income Portfolio",
      portfolioDesc: "",
      riskProfileId: 1,
      userId: 3,
      isActive: true,
      isReal: true,
      isAggregated: false,
      currency: "SGD",
      cash: 62636.3,
      realizedPnl: 0,
      updateDate: "2025-09-18T08:24:49Z",
    },
  ]),
  fetchHoldings: vi.fn().mockImplementation((id: number) => {
    if (id === 2) {
      return Promise.resolve([
        {
          recordId: 6, portfolioId: 2, portfolioName: "Asia Income Portfolio",
          productId: 2001, productName: "DBS Group", currency: "SGD",
          assetClass: "Equity", region: "Asia", subRegion: "Singapore",
          sector: "Financials", subSector: "Banks", productType: "Stock",
          exchangeName: "SGX", contract: 10000, position: 320000, weight: 0.25,
          averagePrice: 30, lastPrice: 32, lastCob: "2026-03-18",
        },
      ]);
    }
    return Promise.resolve([]);
  }),
  fetchPerformance: vi.fn().mockImplementation((id: number) => {
    if (id === 1) {
      return Promise.resolve([
        {
          portfolioId: 1, cobDate: "2025-12-31", nav: 5325000,
          normalizedNav: 253.57, dtdChange: 0.0095,
          mtdChange: 0.2952, qtdChange: 1.5357, ytdChange: 1.5357,
        },
      ]);
    }
    return Promise.resolve([]);
  }),
  fetchNews: vi.fn().mockResolvedValue([]),
}));

function renderWidget(portfolioId: number) {
  useDashboardStore.setState({ selectedPortfolioId: portfolioId });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <SummaryWidget />
    </QueryClientProvider>
  );
}

describe("SummaryWidget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays NAV for portfolio 1", async () => {
    renderWidget(1);
    expect(await screen.findByText("$5,325,000")).toBeInTheDocument();
    expect(screen.getByText("US Growth Portfolio")).toBeInTheDocument();
  });

  it("displays DTD change badge", async () => {
    renderWidget(1);
    expect(await screen.findByText("+0.95%")).toBeInTheDocument();
  });

  it("shows no historical data for portfolio 2", async () => {
    renderWidget(2);
    expect(
      await screen.findByText("No historical performance data available")
    ).toBeInTheDocument();
  });

  it("renders period selector buttons for portfolio 1", async () => {
    renderWidget(1);
    await screen.findByText("$5,325,000");
    expect(screen.getByRole("button", { name: "1M" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "3M" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "6M" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "YTD" })).toBeInTheDocument();
  });

  it("does not render period selector for portfolio 2", async () => {
    renderWidget(2);
    await screen.findByText("No historical performance data available");
    expect(screen.queryByText("1M")).not.toBeInTheDocument();
  });
});
