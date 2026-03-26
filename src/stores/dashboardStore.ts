import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DashboardState, WidgetLayout, WidgetId, Breakpoint, ResponsiveLayouts } from "@/types";

export const DEFAULT_LAYOUTS: ResponsiveLayouts = {
  lg: [
    { i: "summary", x: 0, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
    { i: "allocation", x: 6, y: 0, w: 3, h: 4, minW: 3, minH: 3 },
    { i: "news", x: 9, y: 0, w: 3, h: 4, minW: 3, minH: 3 },
    { i: "holdings", x: 0, y: 4, w: 12, h: 4, minW: 6, minH: 3 },
  ],
  md: [
    { i: "summary", x: 0, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
    { i: "allocation", x: 6, y: 0, w: 6, h: 4, minW: 3, minH: 3 },
    { i: "news", x: 0, y: 4, w: 6, h: 4, minW: 3, minH: 3 },
    { i: "holdings", x: 6, y: 4, w: 6, h: 4, minW: 3, minH: 3 },
  ],
  sm: [
    { i: "summary", x: 0, y: 0, w: 4, h: 4, minW: 2, minH: 3 },
    { i: "allocation", x: 0, y: 4, w: 4, h: 4, minW: 2, minH: 3 },
    { i: "news", x: 0, y: 8, w: 4, h: 4, minW: 2, minH: 3 },
    { i: "holdings", x: 0, y: 12, w: 4, h: 4, minW: 2, minH: 3 },
  ],
};

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set) => ({
      selectedPortfolioId: 1,
      layouts: DEFAULT_LAYOUTS,
      tornOutWidgets: [],

      setSelectedPortfolioId: (id: number) =>
        set({ selectedPortfolioId: id }),

      setLayouts: (breakpoint: Breakpoint, layouts: WidgetLayout[]) =>
        set((state) => ({
          layouts: { ...state.layouts, [breakpoint]: layouts },
        })),

      tearOut: (widgetId: WidgetId) =>
        set((state) => ({
          tornOutWidgets: state.tornOutWidgets.includes(widgetId)
            ? state.tornOutWidgets
            : [...state.tornOutWidgets, widgetId],
        })),

      tearIn: (widgetId: WidgetId) =>
        set((state) => ({
          tornOutWidgets: state.tornOutWidgets.filter((id) => id !== widgetId),
        })),
    }),
    {
      name: "bloomberg-dashboard",
      partialize: (state) => ({
        selectedPortfolioId: state.selectedPortfolioId,
        layouts: state.layouts,
      }),
    }
  )
);
