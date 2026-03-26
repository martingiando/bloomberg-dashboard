import { useCallback } from "react";
import { useDashboardStore } from "@/stores/dashboardStore";
import type { WidgetId } from "@/types";

// Module-level singleton: survives component unmount/remount
const openWindows = new Map<WidgetId, Window>();
const pollIntervals = new Map<WidgetId, ReturnType<typeof setInterval>>();

function startPolling(widgetId: WidgetId) {
  // Don't double-poll
  if (pollIntervals.has(widgetId)) return;

  const interval = setInterval(() => {
    const childWindow = openWindows.get(widgetId);
    if (!childWindow || childWindow.closed) {
      openWindows.delete(widgetId);
      clearInterval(interval);
      pollIntervals.delete(widgetId);
      useDashboardStore.getState().tearIn(widgetId);
    }
  }, 500);

  pollIntervals.set(widgetId, interval);
}

/** @internal For testing only */
export function _resetTearOutState() {
  for (const interval of pollIntervals.values()) {
    clearInterval(interval);
  }
  openWindows.clear();
  pollIntervals.clear();
}

export function useTearOut(widgetId: WidgetId) {
  const isTornOut = useDashboardStore((s) => s.tornOutWidgets.includes(widgetId));

  const tearOut = useCallback(() => {
    if (openWindows.has(widgetId)) return;

    const childWindow = window.open(
      `/tearout.html?widget=${widgetId}`,
      `widget-${widgetId}`,
      "width=520,height=420,menubar=no,toolbar=no,location=no,status=no"
    );

    if (!childWindow) return;

    openWindows.set(widgetId, childWindow);
    useDashboardStore.getState().tearOut(widgetId);
    startPolling(widgetId);
  }, [widgetId]);

  return { tearOut, isTornOut };
}
