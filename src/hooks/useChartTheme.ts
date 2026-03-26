import { useTheme } from "./useTheme";

export interface ChartTheme {
  stroke: string;
  strokeGradientStart: string;
  tooltipBg: string;
  tooltipBorder: string;
  tooltipText: string;
}

const DARK_CHART: ChartTheme = {
  stroke: "#4fc3f7",
  strokeGradientStart: "#4fc3f7",
  tooltipBg: "#131a35",
  tooltipBorder: "#1e2a4a",
  tooltipText: "#e0e0e0",
};

const LIGHT_CHART: ChartTheme = {
  stroke: "#1976d2",
  strokeGradientStart: "#1976d2",
  tooltipBg: "#ffffff",
  tooltipBorder: "#d0d5dd",
  tooltipText: "#1a1a2e",
};

export function useChartTheme(): ChartTheme {
  const theme = useTheme((s) => s.theme);
  return theme === "dark" ? DARK_CHART : LIGHT_CHART;
}
