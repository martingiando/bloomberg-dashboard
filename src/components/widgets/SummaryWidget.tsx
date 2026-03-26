import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useDashboardStore } from "@/stores/dashboardStore";
import { usePortfolioSummary, usePerformance } from "@/hooks/usePortfolioData";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { SummarySkeleton } from "./skeletons";
import { useChartTheme } from "@/hooks/useChartTheme";
import type { PerformanceEntry } from "@/types";

type Period = "1M" | "3M" | "6M" | "YTD";

const PERIODS: Period[] = ["1M", "3M", "6M", "YTD"];

function filterByPeriod(data: PerformanceEntry[], period: Period): PerformanceEntry[] {
  if (data.length === 0) return data;

  const lastDate = new Date(data[data.length - 1].cobDate);
  let cutoff: Date;

  switch (period) {
    case "1M":
      cutoff = new Date(lastDate);
      cutoff.setMonth(cutoff.getMonth() - 1);
      break;
    case "3M":
      cutoff = new Date(lastDate);
      cutoff.setMonth(cutoff.getMonth() - 3);
      break;
    case "6M":
      cutoff = new Date(lastDate);
      cutoff.setMonth(cutoff.getMonth() - 6);
      break;
    case "YTD":
      return data;
  }

  return data.filter((d) => new Date(d.cobDate) >= cutoff);
}

function useFlash(value: number | undefined): "up" | "down" | null {
  const prevRef = useRef(value);
  const [flash, setFlash] = useState<"up" | "down" | null>(null);

  useEffect(() => {
    if (value === undefined || prevRef.current === undefined) {
      prevRef.current = value;
      return;
    }
    if (value !== prevRef.current) {
      setFlash(value > prevRef.current ? "up" : "down");
      const timeout = setTimeout(() => setFlash(null), 600);
      prevRef.current = value;
      return () => clearTimeout(timeout);
    }
  }, [value]);

  return flash;
}

export function SummaryWidget() {
  const portfolioId = useDashboardStore((s) => s.selectedPortfolioId);
  const { data: summary, isLoading } = usePortfolioSummary(portfolioId);
  const { data: performance } = usePerformance(portfolioId);
  const flash = useFlash(summary?.nav);
  const chart = useChartTheme();
  const [period, setPeriod] = useState<Period>("YTD");

  const filteredPerformance = useMemo(
    () => filterByPeriod(performance ?? [], period),
    [performance, period]
  );

  const tooltipStyle = useMemo(() => ({
    backgroundColor: chart.tooltipBg,
    border: `1px solid ${chart.tooltipBorder}`,
    borderRadius: "6px",
    color: chart.tooltipText,
    fontSize: "12px",
  }), [chart.tooltipBg, chart.tooltipBorder, chart.tooltipText]);

  const tooltipFormatter = useCallback(
    (value: unknown) => [Number(value).toFixed(2), "Normalized NAV"],
    []
  );

  const tooltipLabelFormatter = useCallback(
    (label: unknown) => String(label),
    []
  );

  if (isLoading || !summary) {
    return <SummarySkeleton />;
  }

  const isPositiveDay = summary.dtdChange >= 0;
  const isPositiveYtd = summary.ytdChange >= 0;
  const hasChart = summary.hasPerformanceData && filteredPerformance.length > 0;

  return (
    <div className="flex flex-col h-full gap-3">
      <div>
        <p className="text-xs text-text-muted uppercase tracking-wider">
          {summary.portfolioName}
        </p>
        <p
          className={`text-3xl font-bold tabular-nums mt-1 transition-colors duration-500 ${
            flash === "up"
              ? "text-accent-green"
              : flash === "down"
                ? "text-accent-red"
                : "text-text-primary"
          }`}
        >
          {formatCurrency(summary.nav, summary.currency)}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge
            className={`flex items-center gap-1 ${
              isPositiveDay
                ? "bg-accent-green/15 text-accent-green border-accent-green/30"
                : "bg-accent-red/15 text-accent-red border-accent-red/30"
            }`}
          >
            {isPositiveDay ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            <span className="tabular-nums">
              {formatPercent(summary.dtdChange)}
            </span>
            <span className="text-text-muted text-[10px] ml-1">DTD</span>
          </Badge>

          <Badge
            className={`flex items-center gap-1 ${
              isPositiveYtd
                ? "bg-accent-green/15 text-accent-green border-accent-green/30"
                : "bg-accent-red/15 text-accent-red border-accent-red/30"
            }`}
          >
            <span className="tabular-nums">
              {formatPercent(summary.ytdChange)}
            </span>
            <span className="text-text-muted text-[10px] ml-1">YTD</span>
          </Badge>
        </div>

        {summary.hasPerformanceData && (
          <div className="flex items-center gap-1">
            {PERIODS.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-2 py-0.5 text-[10px] font-semibold rounded transition-colors ${
                  period === p
                    ? "bg-primary/20 text-primary"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 min-h-0">
        {hasChart ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={filteredPerformance}
              margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="navGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chart.strokeGradientStart} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={chart.strokeGradientStart} stopOpacity={0} />
                </linearGradient>
              </defs>
              <YAxis domain={["dataMin", "dataMax"]} hide />
              <Tooltip
                contentStyle={tooltipStyle}
                labelFormatter={tooltipLabelFormatter}
                formatter={tooltipFormatter}
              />
              <Area
                type="monotone"
                dataKey="normalizedNav"
                stroke={chart.stroke}
                strokeWidth={1.5}
                fill="url(#navGradient)"
                dot={false}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-text-muted text-xs border border-dashed border-border-widget rounded">
            No historical performance data available
          </div>
        )}
      </div>
    </div>
  );
}
