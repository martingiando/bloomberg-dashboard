import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HoldingsWidget } from "@/components/widgets/HoldingsWidget";
import { useDashboardStore } from "@/stores/dashboardStore";

vi.mock("@/services/api", () => ({
  fetchPortfolios: vi.fn().mockResolvedValue([]),
  fetchHoldings: vi.fn().mockResolvedValue([
    {
      recordId: 1, portfolioId: 1, portfolioName: "Test",
      productId: 1001, productName: "Apple Inc", currency: "USD",
      assetClass: "Equity", region: "NA", subRegion: "US",
      sector: "Tech", subSector: "HW", productType: "Stock",
      exchangeName: "NASDAQ", contract: 5000, position: 875000,
      weight: 0.32, averagePrice: 165.5, lastPrice: 175, lastCob: "2026-03-18",
    },
    {
      recordId: 2, portfolioId: 1, portfolioName: "Test",
      productId: 1002, productName: "Microsoft Corp", currency: "USD",
      assetClass: "Equity", region: "NA", subRegion: "US",
      sector: "Tech", subSector: "SW", productType: "Stock",
      exchangeName: "NASDAQ", contract: 2000, position: 825000,
      weight: 0.30, averagePrice: 380, lastPrice: 412, lastCob: "2026-03-18",
    },
    {
      recordId: 5, portfolioId: 1, portfolioName: "Test",
      productId: 1005, productName: "Cash USD", currency: "USD",
      assetClass: "Cash", region: "NA", subRegion: "US",
      sector: "Cash", subSector: "Cash", productType: "Cash",
      exchangeName: null, contract: 50000, position: 50000,
      weight: 0.02, averagePrice: 1, lastPrice: 1, lastCob: "2026-03-18",
    },
  ]),
  fetchPerformance: vi.fn().mockResolvedValue([]),
  fetchNews: vi.fn().mockResolvedValue([]),
}));

function renderWidget() {
  useDashboardStore.setState({ selectedPortfolioId: 1 });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <HoldingsWidget />
    </QueryClientProvider>
  );
}

describe("HoldingsWidget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders all holdings", async () => {
    renderWidget();
    expect(await screen.findByText("Apple Inc")).toBeInTheDocument();
    expect(screen.getByText("Microsoft Corp")).toBeInTheDocument();
    expect(screen.getByText("Cash USD")).toBeInTheDocument();
  });

  it("renders column headers", async () => {
    renderWidget();
    await screen.findByText("Apple Inc");
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Asset Class")).toBeInTheDocument();
    expect(screen.getByText("Price")).toBeInTheDocument();
    expect(screen.getByText("Weight")).toBeInTheDocument();
    expect(screen.getByText("P&L")).toBeInTheDocument();
  });

  it("displays weight as percentage", async () => {
    renderWidget();
    await screen.findByText("Apple Inc");
    expect(screen.getByText("32.0%")).toBeInTheDocument();
    expect(screen.getByText("30.0%")).toBeInTheDocument();
  });

  it("sorts by column on click", async () => {
    renderWidget();
    await screen.findByText("Apple Inc");

    const nameHeader = screen.getByText("Name");
    // First click: name desc (M > C > A)
    await userEvent.click(nameHeader);
    let rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Microsoft Corp");

    // Second click: name asc (A > C > M)
    await userEvent.click(nameHeader);
    rows = screen.getAllByRole("row");
    expect(rows[1]).toHaveTextContent("Apple Inc");
  });
});
