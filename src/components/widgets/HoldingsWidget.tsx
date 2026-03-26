import { useMemo, useState } from "react";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react";
import { useDashboardStore } from "@/stores/dashboardStore";
import { useHoldings } from "@/hooks/usePortfolioData";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { HoldingsSkeleton } from "./skeletons";
import type { Holding } from "@/types";

type SortKey = "productName" | "assetClass" | "lastPrice" | "weight" | "pnl";
type SortDir = "asc" | "desc";

function computePnl(h: Holding): number {
  return (h.lastPrice - h.averagePrice) * h.contract;
}

const COLUMNS: { key: SortKey; label: string; align?: "right" }[] = [
  { key: "productName", label: "Name" },
  { key: "assetClass", label: "Asset Class" },
  { key: "lastPrice", label: "Price", align: "right" },
  { key: "weight", label: "Weight", align: "right" },
  { key: "pnl", label: "P&L", align: "right" },
];

export function HoldingsWidget() {
  const portfolioId = useDashboardStore((s) => s.selectedPortfolioId);
  const { data: holdings, isLoading } = useHoldings(portfolioId);
  const [sortKey, setSortKey] = useState<SortKey>("weight");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const sorted = useMemo(() => {
    if (!holdings) return [];
    return [...holdings].sort((a, b) => {
      let valA: number | string;
      let valB: number | string;

      switch (sortKey) {
        case "productName":
          valA = a.productName;
          valB = b.productName;
          break;
        case "assetClass":
          valA = a.assetClass;
          valB = b.assetClass;
          break;
        case "lastPrice":
          valA = a.lastPrice;
          valB = b.lastPrice;
          break;
        case "weight":
          valA = a.weight;
          valB = b.weight;
          break;
        case "pnl":
          valA = computePnl(a);
          valB = computePnl(b);
          break;
      }

      if (typeof valA === "string" && typeof valB === "string") {
        return sortDir === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      return sortDir === "asc"
        ? (valA as number) - (valB as number)
        : (valB as number) - (valA as number);
    });
  }, [holdings, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  if (isLoading || !holdings) {
    return <HoldingsSkeleton />;
  }

  const currency = holdings[0]?.currency ?? "USD";

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-bg-widget z-10">
          <tr className="border-b border-border-widget">
            {COLUMNS.map((col) => (
              <th
                key={col.key}
                className={`py-2 px-3 font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-primary transition-colors select-none ${
                  col.align === "right" ? "text-right" : "text-left"
                }`}
                onClick={() => handleSort(col.key)}
              >
                <span className="inline-flex items-center gap-1">
                  {col.label}
                  {sortKey === col.key ? (
                    sortDir === "asc" ? (
                      <ArrowUp size={11} />
                    ) : (
                      <ArrowDown size={11} />
                    )
                  ) : (
                    <ArrowUpDown size={11} className="opacity-30" />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((h) => {
            const pnl = computePnl(h);
            const pnlPercent = h.averagePrice > 0
              ? (h.lastPrice - h.averagePrice) / h.averagePrice
              : 0;

            return (
              <tr
                key={h.recordId}
                className="border-b border-border-widget/50 hover:bg-border-widget/30 transition-colors"
              >
                <td className="py-2 px-3 text-text-primary font-medium">
                  {h.productName}
                </td>
                <td className="py-2 px-3 text-text-muted">
                  {h.assetClass}
                </td>
                <td className="py-2 px-3 text-right text-text-primary tabular-nums">
                  {formatCurrency(h.lastPrice, h.currency)}
                </td>
                <td className="py-2 px-3 text-right text-text-muted tabular-nums">
                  {(h.weight * 100).toFixed(1)}%
                </td>
                <td
                  className={`py-2 px-3 text-right tabular-nums ${
                    pnl >= 0 ? "text-accent-green" : "text-accent-red"
                  }`}
                >
                  <span>{formatCurrency(pnl, currency)}</span>
                  <span className="text-[10px] ml-1 opacity-70">
                    {formatPercent(pnlPercent)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
