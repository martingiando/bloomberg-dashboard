import { useCallback, useMemo, useRef, type ReactNode } from "react";
import {
  ResponsiveGridLayout,
  useContainerWidth,
} from "react-grid-layout";
import type { Layout, LayoutItem, ResponsiveLayouts } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import { useDashboardStore } from "@/stores/dashboardStore";
import { WidgetWrapper } from "./WidgetWrapper";
import { SummaryWidget } from "@/components/widgets/SummaryWidget";
import { AllocationWidget } from "@/components/widgets/AllocationWidget";
import { NewsWidget } from "@/components/widgets/NewsWidget";
import { HoldingsWidget } from "@/components/widgets/HoldingsWidget";
import type { WidgetId, WidgetLayout, Breakpoint } from "@/types";

const WIDGET_CONFIG: Record<WidgetId, { title: string; component: ReactNode }> = {
  summary: { title: "Portfolio Summary", component: <SummaryWidget /> },
  allocation: { title: "Asset Allocation", component: <AllocationWidget /> },
  news: { title: "Market News", component: <NewsWidget /> },
  holdings: { title: "Holdings", component: <HoldingsWidget /> },
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 12, sm: 4 };

const WIDGET_IDS: WidgetId[] = ["summary", "allocation", "news", "holdings"];

export function DashboardGrid() {
  const storeLayouts = useDashboardStore((s) => s.layouts);
  const tornOutWidgets = useDashboardStore((s) => s.tornOutWidgets);
  const setLayouts = useDashboardStore((s) => s.setLayouts);
  const { width, containerRef, mounted } = useContainerWidth();
  const currentBreakpointRef = useRef<Breakpoint>("lg");
  const isUserInteractingRef = useRef(false);

  // Convert store layouts to RGL format, filtering torn-out widgets
  const rglLayouts = useMemo<ResponsiveLayouts>(() => {
    const result: Record<string, readonly LayoutItem[]> = {};
    for (const bp of ["lg", "md", "sm"] as const) {
      result[bp] = (storeLayouts[bp] ?? []).filter(
        (l) => !tornOutWidgets.includes(l.i as WidgetId)
      );
    }
    return result;
  }, [storeLayouts, tornOutWidgets]);

  const handleDragStart = useCallback(() => {
    isUserInteractingRef.current = true;
  }, []);

  const handleResizeStart = useCallback(() => {
    isUserInteractingRef.current = true;
  }, []);

  const handleLayoutChange = useCallback(
    (_currentLayout: Layout, allLayouts: ResponsiveLayouts) => {
      if (!isUserInteractingRef.current) return;
      isUserInteractingRef.current = false;

      const bp = currentBreakpointRef.current;
      const newLayout = allLayouts[bp];
      if (!newLayout) return;

      const oldByKey = new Map<string, WidgetLayout>(
        (storeLayouts[bp] ?? []).map((ol) => [ol.i, ol])
      );

      const updated: WidgetLayout[] = newLayout.map((l: LayoutItem) => {
        const old = oldByKey.get(l.i);
        return {
          i: l.i as WidgetId,
          x: l.x,
          y: l.y,
          w: l.w,
          h: l.h,
          minW: old?.minW,
          minH: old?.minH,
        };
      });

      // Re-add torn-out widgets so they persist
      const tornOutLayouts = (storeLayouts[bp] ?? []).filter((l) =>
        tornOutWidgets.includes(l.i)
      );
      setLayouts(bp, [...updated, ...tornOutLayouts]);
    },
    [storeLayouts, tornOutWidgets, setLayouts]
  );

  const handleBreakpointChange = useCallback((newBreakpoint: string) => {
    currentBreakpointRef.current = newBreakpoint as Breakpoint;
  }, []);

  // Visible widget IDs (not torn out)
  const visibleWidgets = useMemo(
    () => WIDGET_IDS.filter((id) => !tornOutWidgets.includes(id)),
    [tornOutWidgets]
  );

  return (
    <div ref={containerRef} id="dashboard-grid" className="p-4">
      {mounted && (
        <ResponsiveGridLayout
          className="layout"
          layouts={rglLayouts}
          width={width}
          breakpoints={BREAKPOINTS}
          cols={COLS}
          rowHeight={80}
          dragConfig={{
            enabled: true,
            handle: ".widget-drag-handle",
          }}
          resizeConfig={{
            enabled: true,
          }}
          onDragStart={handleDragStart}
          onResizeStart={handleResizeStart}
          onLayoutChange={handleLayoutChange}
          onBreakpointChange={handleBreakpointChange}
          autoSize={true}
        >
          {visibleWidgets.map((widgetId) => {
            const config = WIDGET_CONFIG[widgetId];
            return (
              <div key={widgetId}>
                <WidgetWrapper title={config.title} widgetId={widgetId}>
                  {config.component}
                </WidgetWrapper>
              </div>
            );
          })}
        </ResponsiveGridLayout>
      )}
    </div>
  );
}
