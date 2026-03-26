import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DashboardGrid } from "@/components/layout/DashboardGrid";
import { useDashboardStore, DEFAULT_LAYOUTS } from "@/stores/dashboardStore";

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>
  );
}

describe("DashboardGrid", () => {
  beforeEach(() => {
    useDashboardStore.setState({
      selectedPortfolioId: 1,
      layouts: DEFAULT_LAYOUTS,
      tornOutWidgets: [],
    });
  });

  it("renders all 4 widgets", () => {
    renderWithProviders(<DashboardGrid />);
    expect(screen.getByText("Portfolio Summary")).toBeInTheDocument();
    expect(screen.getByText("Asset Allocation")).toBeInTheDocument();
    expect(screen.getByText("Market News")).toBeInTheDocument();
    expect(screen.getByText("Holdings")).toBeInTheDocument();
  });

  it("hides torn-out widgets from the grid", () => {
    useDashboardStore.setState({ tornOutWidgets: ["news"] });
    renderWithProviders(<DashboardGrid />);
    expect(screen.getByText("Portfolio Summary")).toBeInTheDocument();
    expect(screen.getByText("Asset Allocation")).toBeInTheDocument();
    expect(screen.queryByText("Market News")).not.toBeInTheDocument();
    expect(screen.getByText("Holdings")).toBeInTheDocument();
  });
});
