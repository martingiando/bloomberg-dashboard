import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useTearOut, _resetTearOutState } from "@/hooks/useTearOut";
import { useDashboardStore, DEFAULT_LAYOUTS } from "@/stores/dashboardStore";

describe("useTearOut", () => {
  let mockWindow: { closed: boolean; close: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    useDashboardStore.setState({
      selectedPortfolioId: 1,
      layouts: DEFAULT_LAYOUTS,
      tornOutWidgets: [],
    });

    _resetTearOutState();
    mockWindow = { closed: false, close: vi.fn() };
    vi.spyOn(window, "open").mockReturnValue(mockWindow as unknown as Window);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("opens a new window with correct URL", () => {
    const { result } = renderHook(() => useTearOut("news"));

    act(() => {
      result.current.tearOut();
    });

    expect(window.open).toHaveBeenCalledWith(
      "/tearout.html?widget=news",
      "widget-news",
      expect.stringContaining("width=520")
    );
  });

  it("marks widget as torn out in store", () => {
    const { result } = renderHook(() => useTearOut("news"));

    act(() => {
      result.current.tearOut();
    });

    expect(useDashboardStore.getState().tornOutWidgets).toContain("news");
  });

  it("restores widget when child window closes", () => {
    const { result } = renderHook(() => useTearOut("news"));

    act(() => {
      result.current.tearOut();
    });

    expect(useDashboardStore.getState().tornOutWidgets).toContain("news");

    // Simulate child window closing
    mockWindow.closed = true;

    act(() => {
      vi.advanceTimersByTime(600);
    });

    expect(useDashboardStore.getState().tornOutWidgets).not.toContain("news");
  });

  it("does not open duplicate windows", () => {
    const { result } = renderHook(() => useTearOut("news"));

    act(() => {
      result.current.tearOut();
      result.current.tearOut();
    });

    expect(window.open).toHaveBeenCalledTimes(1);
  });
});
