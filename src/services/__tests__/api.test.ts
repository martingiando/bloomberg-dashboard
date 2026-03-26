import { describe, it, expect } from "vitest";
import {
  fetchPortfolios,
  fetchHoldings,
  fetchNews,
  fetchPerformance,
} from "@/services/api";

describe("fetchPortfolios", () => {
  it("returns 2 portfolios", async () => {
    const result = await fetchPortfolios();
    expect(result).toHaveLength(2);
    expect(result[0].portfolioName).toBe("US Growth Portfolio");
    expect(result[1].portfolioName).toBe("Asia Income Portfolio");
  });
});

describe("fetchHoldings", () => {
  it("returns 5 holdings for portfolio 1", async () => {
    const result = await fetchHoldings(1);
    expect(result).toHaveLength(5);
    expect(result.every((h) => h.portfolioId === 1)).toBe(true);
  });

  it("returns 5 holdings for portfolio 2", async () => {
    const result = await fetchHoldings(2);
    expect(result).toHaveLength(5);
    expect(result.every((h) => h.portfolioId === 2)).toBe(true);
  });

  it("returns empty for non-existent portfolio", async () => {
    const result = await fetchHoldings(999);
    expect(result).toHaveLength(0);
  });
});

describe("fetchNews", () => {
  it("returns 3 news items for portfolio 1", async () => {
    const result = await fetchNews(1);
    expect(result).toHaveLength(3);
  });

  it("returns 2 news items for portfolio 2", async () => {
    const result = await fetchNews(2);
    expect(result).toHaveLength(2);
  });
});

describe("fetchPerformance", () => {
  it("returns performance entries for portfolio 1", async () => {
    const result = await fetchPerformance(1);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((p) => p.portfolioId === 1)).toBe(true);
  });

  it("returns empty array for portfolio 2 (no data)", async () => {
    const result = await fetchPerformance(2);
    expect(result).toHaveLength(0);
  });
});
