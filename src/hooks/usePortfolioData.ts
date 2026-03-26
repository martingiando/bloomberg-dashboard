import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  fetchPortfolios,
  fetchHoldings,
  fetchNews,
  fetchPerformance,
} from "@/services/api";
import { buildPortfolioSummary } from "@/lib/calculations";
import type { PortfolioSummary } from "@/types";

export function usePortfolios() {
  return useQuery({
    queryKey: ["portfolios"],
    queryFn: fetchPortfolios,
    staleTime: Infinity,
  });
}

export function useHoldings(portfolioId: number) {
  return useQuery({
    queryKey: ["holdings", portfolioId],
    queryFn: () => fetchHoldings(portfolioId),
    refetchInterval: 7000,
    placeholderData: keepPreviousData,
  });
}

export function usePerformance(portfolioId: number) {
  return useQuery({
    queryKey: ["performance", portfolioId],
    queryFn: () => fetchPerformance(portfolioId),
    refetchInterval: 10000,
    placeholderData: keepPreviousData,
  });
}

export function useNews(portfolioId: number) {
  return useQuery({
    queryKey: ["news", portfolioId],
    queryFn: () => fetchNews(portfolioId),
    refetchInterval: 5000,
    placeholderData: keepPreviousData,
  });
}

export function usePortfolioSummary(
  portfolioId: number
): { data: PortfolioSummary | undefined; isLoading: boolean } {
  const { data: portfolios, isLoading: loadingPortfolios } = usePortfolios();
  const { data: holdings, isLoading: loadingHoldings } =
    useHoldings(portfolioId);
  const { data: performance, isLoading: loadingPerformance } =
    usePerformance(portfolioId);

  const isLoading = loadingPortfolios || loadingHoldings || loadingPerformance;

  if (isLoading || !portfolios || !holdings || !performance) {
    return { data: undefined, isLoading };
  }

  const portfolio = portfolios.find((p) => p.portfolioId === portfolioId);
  if (!portfolio) {
    return { data: undefined, isLoading: false };
  }

  return {
    data: buildPortfolioSummary(portfolio, holdings, performance),
    isLoading: false,
  };
}
