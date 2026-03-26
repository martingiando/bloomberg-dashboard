import type { Portfolio, Holding, NewsItem, PerformanceEntry } from "@/types";
import {
  portfolios,
  portfolioHoldings,
  portfolioNews,
  portfolioPerformance,
} from "@/data/mockData";

function delay(ms: number = 100): Promise<void> {
  const jitter = Math.random() * 150;
  return new Promise((resolve) => setTimeout(resolve, ms + jitter));
}

// Accumulated drift per holding for realistic price simulation
const priceDrift = new Map<number, number>();

function applyPriceJitter(originalPrice: number, recordId: number): number {
  const currentDrift = priceDrift.get(recordId) ?? 0;
  const change = (Math.random() - 0.5) * 0.004 * originalPrice;
  let newDrift = currentDrift + change;

  const maxDrift = originalPrice * 0.05;
  newDrift = Math.max(-maxDrift, Math.min(maxDrift, newDrift));

  priceDrift.set(recordId, newDrift);
  return originalPrice + newDrift;
}

const navDrift = new Map<string, number>();

function applyNavJitter(originalNav: number, key: string): number {
  const currentDrift = navDrift.get(key) ?? 0;
  const change = (Math.random() - 0.5) * 0.002 * originalNav;
  let newDrift = currentDrift + change;

  const maxDrift = originalNav * 0.03;
  newDrift = Math.max(-maxDrift, Math.min(maxDrift, newDrift));

  navDrift.set(key, newDrift);
  return originalNav + newDrift;
}

// Small random walk for dtdChange
const dtdDrift = new Map<string, number>();

function applyDtdJitter(originalDtd: number, key: string): number {
  const currentDrift = dtdDrift.get(key) ?? 0;
  const change = (Math.random() - 0.5) * 0.001;
  let newDrift = currentDrift + change;

  newDrift = Math.max(-0.005, Math.min(0.005, newDrift));

  dtdDrift.set(key, newDrift);
  return originalDtd + newDrift;
}

export async function fetchPortfolios(): Promise<Portfolio[]> {
  await delay(50);
  return portfolios;
}

export async function fetchHoldings(portfolioId: number): Promise<Holding[]> {
  await delay();
  return portfolioHoldings
    .filter((h) => h.portfolioId === portfolioId)
    .map((h) => ({
      ...h,
      lastPrice: applyPriceJitter(h.lastPrice, h.recordId),
    }));
}

export async function fetchNews(portfolioId: number): Promise<NewsItem[]> {
  await delay(80);
  return portfolioNews.filter((n) => n.portfolioId === portfolioId);
}

export async function fetchPerformance(
  portfolioId: number
): Promise<PerformanceEntry[]> {
  await delay(120);
  const entries = portfolioPerformance.filter(
    (p) => p.portfolioId === portfolioId
  );

  if (entries.length === 0) return entries;

  // Apply jitter only to the last entry (current NAV + dtdChange)
  const lastIdx = entries.length - 1;
  const last = entries[lastIdx];
  const key = `${portfolioId}-${last.cobDate}`;

  return [
    ...entries.slice(0, lastIdx),
    {
      ...last,
      nav: applyNavJitter(last.nav, key),
      dtdChange: applyDtdJitter(last.dtdChange, key),
    },
  ];
}
