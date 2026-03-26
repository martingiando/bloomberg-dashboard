import { describe, it, expect, beforeEach } from "vitest";
import { useDashboardStore, DEFAULT_LAYOUTS } from "@/stores/dashboardStore";

describe("dashboardStore", () => {
  beforeEach(() => {
    useDashboardStore.setState({
      selectedPortfolioId: 1,
      layouts: DEFAULT_LAYOUTS,
      tornOutWidgets: [],
    });
  });

  it("has correct initial state", () => {
    const state = useDashboardStore.getState();
    expect(state.selectedPortfolioId).toBe(1);
    expect(state.layouts.lg).toHaveLength(4);
    expect(state.layouts.md).toHaveLength(4);
    expect(state.layouts.sm).toHaveLength(4);
    expect(state.tornOutWidgets).toHaveLength(0);
  });

  it("setSelectedPortfolioId updates portfolio", () => {
    useDashboardStore.getState().setSelectedPortfolioId(2);
    expect(useDashboardStore.getState().selectedPortfolioId).toBe(2);
  });

  it("setLayouts updates layouts for a specific breakpoint", () => {
    const newLayouts = [
      { i: "summary" as const, x: 0, y: 0, w: 12, h: 4 },
    ];
    useDashboardStore.getState().setLayouts("lg", newLayouts);
    expect(useDashboardStore.getState().layouts.lg).toHaveLength(1);
    expect(useDashboardStore.getState().layouts.lg[0].w).toBe(12);
    // Other breakpoints unchanged
    expect(useDashboardStore.getState().layouts.md).toHaveLength(4);
  });

  it("tearOut adds widget to tornOutWidgets", () => {
    useDashboardStore.getState().tearOut("news");
    expect(useDashboardStore.getState().tornOutWidgets).toContain("news");
  });

  it("tearOut does not duplicate widget", () => {
    useDashboardStore.getState().tearOut("news");
    useDashboardStore.getState().tearOut("news");
    expect(useDashboardStore.getState().tornOutWidgets).toHaveLength(1);
  });

  it("tearIn removes widget from tornOutWidgets", () => {
    useDashboardStore.getState().tearOut("news");
    useDashboardStore.getState().tearIn("news");
    expect(useDashboardStore.getState().tornOutWidgets).toHaveLength(0);
  });
});
