import { useMemo } from "react";
import { useDashboardStore } from "@/stores/dashboardStore";
import { useNews } from "@/hooks/usePortfolioData";
import { formatTimestamp } from "@/lib/utils";
import { NewsSkeleton } from "./skeletons";

const SENTIMENT_STYLES = {
  positive: "bg-accent-green",
  negative: "bg-accent-red",
  neutral: "bg-accent-amber",
} as const;

export function NewsWidget() {
  const portfolioId = useDashboardStore((s) => s.selectedPortfolioId);
  const { data: news, isLoading } = useNews(portfolioId);

  const sortedNews = useMemo(() => {
    if (!news) return [];
    return [...news].sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [news]);

  if (isLoading || !news) {
    return <NewsSkeleton />;
  }

  if (sortedNews.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-text-muted text-xs border border-dashed border-border-widget rounded">
        No news available
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 h-full overflow-y-auto custom-scrollbar">
      {sortedNews.map((item) => (
        <article
          key={item.id}
          className="flex gap-3 pb-3 border-b border-border-widget last:border-b-0"
        >
          <div className="flex-shrink-0 mt-1.5">
            <div
              className={`w-2 h-2 rounded-full ${SENTIMENT_STYLES[item.sentiment]}`}
              title={item.sentiment}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-text-primary leading-tight line-clamp-2">
              {item.headline}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] text-text-muted font-semibold uppercase">
                {item.source}
              </span>
              <span className="text-[10px] text-text-muted">
                {formatTimestamp(item.timestamp)}
              </span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
