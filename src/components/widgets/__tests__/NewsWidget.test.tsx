import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NewsWidget } from "@/components/widgets/NewsWidget";
import { useDashboardStore } from "@/stores/dashboardStore";

vi.mock("@/services/api", () => ({
  fetchPortfolios: vi.fn().mockResolvedValue([]),
  fetchHoldings: vi.fn().mockResolvedValue([]),
  fetchPerformance: vi.fn().mockResolvedValue([]),
  fetchNews: vi.fn().mockResolvedValue([
    {
      id: 1, portfolioId: 1,
      headline: "Apple unveils next-gen AI chips",
      source: "Bloomberg",
      timestamp: "2026-03-18T10:05:00Z",
      sentiment: "positive",
    },
    {
      id: 2, portfolioId: 1,
      headline: "NVIDIA rallies on strong data center demand",
      source: "Reuters",
      timestamp: "2026-03-18T09:30:00Z",
      sentiment: "positive",
    },
    {
      id: 3, portfolioId: 1,
      headline: "Amazon faces renewed antitrust concerns",
      source: "WSJ",
      timestamp: "2026-03-18T08:45:00Z",
      sentiment: "negative",
    },
  ]),
}));

function renderWidget() {
  useDashboardStore.setState({ selectedPortfolioId: 1 });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <NewsWidget />
    </QueryClientProvider>
  );
}

describe("NewsWidget", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders all 3 headlines", async () => {
    renderWidget();
    expect(
      await screen.findByText("Apple unveils next-gen AI chips")
    ).toBeInTheDocument();
    expect(
      screen.getByText("NVIDIA rallies on strong data center demand")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Amazon faces renewed antitrust concerns")
    ).toBeInTheDocument();
  });

  it("renders news sources", async () => {
    renderWidget();
    expect(await screen.findByText("Bloomberg")).toBeInTheDocument();
    expect(screen.getByText("Reuters")).toBeInTheDocument();
    expect(screen.getByText("WSJ")).toBeInTheDocument();
  });
});
