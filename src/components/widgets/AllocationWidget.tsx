import { useCallback, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useDashboardStore } from "@/stores/dashboardStore";
import { useHoldings } from "@/hooks/usePortfolioData";
import { computeAllocation } from "@/lib/calculations";
import { AllocationSkeleton } from "./skeletons";
import { useChartTheme } from "@/hooks/useChartTheme";

export function AllocationWidget() {
  const portfolioId = useDashboardStore((s) => s.selectedPortfolioId);
  const { data: holdings, isLoading } = useHoldings(portfolioId);
  const chart = useChartTheme();

  const allocation = useMemo(() => {
    if (!holdings) return [];
    return computeAllocation(holdings);
  }, [holdings]);

  const totalWeight = useMemo(
    () => allocation.reduce((sum, s) => sum + s.weight, 0),
    [allocation]
  );

  const tooltipStyle = useMemo(() => ({
    backgroundColor: chart.tooltipBg,
    border: `1px solid ${chart.tooltipBorder}`,
    borderRadius: "6px",
    color: chart.tooltipText,
    fontSize: "12px",
  }), [chart.tooltipBg, chart.tooltipBorder, chart.tooltipText]);

  const tooltipFormatter = useCallback(
    (value: unknown) => [
      `${((Number(value) / totalWeight) * 100).toFixed(1)}%`,
      "Weight",
    ],
    [totalWeight]
  );

  if (isLoading || !holdings) {
    return <AllocationSkeleton />;
  }

  return (
    <div className="flex flex-col h-full gap-2">
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={allocation}
              dataKey="weight"
              nameKey="assetClass"
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={2}
              strokeWidth={0}
              animationDuration={500}
            >
              {allocation.map((slice) => (
                <Cell key={slice.assetClass} fill={slice.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={tooltipFormatter}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-col gap-1.5">
        {allocation.map((slice) => (
          <div
            key={slice.assetClass}
            className="flex items-center justify-between text-xs"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: slice.color }}
              />
              <span className="text-text-primary">{slice.assetClass}</span>
            </div>
            <span className="text-text-muted tabular-nums">
              {((slice.weight / totalWeight) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
