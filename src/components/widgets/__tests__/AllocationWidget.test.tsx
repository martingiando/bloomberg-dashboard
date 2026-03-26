import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AllocationWidget } from "@/components/widgets/AllocationWidget";
import { useDashboardStore } from "@/stores/dashboardStore";

vi.mock("@/services/api", () => ({
  fetchPortfolios: vi.fn().mockResolvedValue([]),
  fetchHoldings: vi.fn().mockResolvedValue([
    {
      recordId: 6, portfolioId: 2, portfolioName: "Asia Income Portfolio",
      productId: 2001, productName: "DBS Group", currency: "SGD",
      assetClass: "Equity", region: "Asia", subRegion: "Singapore",
      sector: "Financials", subSector: "Banks", productType: "Stock",
      exchangeName: "SGX", contract: 10000, position: 320000, weight: 0.25,
      averagePrice: 30, lastPrice: 32, lastCob: "2026-03-18",
    },
    {
      recordId: 9, portfolioId: 2, portfolioName: "Asia Income Portfolio",
      productId: 2004, productName: "SG Gov Bond", currency: "SGD",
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
  ]),
  fetchPerformance: vi.fn().mockResolvedValue([]),
  fetchNews: vi.fn().mockResolvedValue([]),
}));

function renderWidget() {
  useDashboardStore.setState({ selectedPortfolioId: 2 });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <AllocationWidget />
    </QueryClientProvider>
  );
}

describe("AllocationWidget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders legend entries for all asset classes", async () => {
    renderWidget();
    expect(await screen.findByText("Equity")).toBeInTheDocument();
    expect(screen.getByText("Fixed Income")).toBeInTheDocument();
    expect(screen.getByText("Cash")).toBeInTheDocument();
  });

  it("renders percentage values in the legend", async () => {
    renderWidget();
    // Equity: 0.25 / 0.43 ≈ 58.1%
    expect(await screen.findByText("58.1%")).toBeInTheDocument();
    // Fixed Income: 0.15 / 0.43 ≈ 34.9%
    expect(screen.getByText("34.9%")).toBeInTheDocument();
    // Cash: 0.03 / 0.43 ≈ 7.0%
    expect(screen.getByText("7.0%")).toBeInTheDocument();
  });
});
