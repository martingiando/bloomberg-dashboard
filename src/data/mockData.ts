import type { Portfolio, Holding, NewsItem, PerformanceEntry } from "@/types";

// ==============================
// PORTFOLIOS
// ==============================
export const portfolios: Portfolio[] = [
  {
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    portfolioDesc: "Tech-heavy growth portfolio focused on capital appreciation",
    riskProfileId: 1,
    userId: 3,
    isActive: true,
    isReal: true,
    isAggregated: false,
    currency: "USD",
    cash: 10072675.09,
    realizedPnl: 0.0,
    updateDate: "2025-09-09T05:56:32Z"
  },
  {
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    portfolioDesc: "Dividend and income-focused portfolio across Asia",
    riskProfileId: 1,
    userId: 3,
    isActive: true,
    isReal: true,
    isAggregated: false,
    currency: "SGD",
    cash: 62636.3,
    realizedPnl: 0.0,
    updateDate: "2025-09-18T08:24:49Z"
  }
];


// ==============================
// HOLDINGS
// ==============================
export const portfolioHoldings: Holding[] = [
  // ==============================
  // PORTFOLIO 1 — US GROWTH
  // ==============================
  {
    recordId: 1,
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    productId: 1001,
    productName: "Apple Inc",
    currency: "USD",
    assetClass: "Equity",
    region: "North America",
    subRegion: "United States",
    sector: "Information Technology",
    subSector: "Technology Hardware",
    productType: "Stock",
    exchangeName: "NASDAQ",
    contract: 5000,
    position: 875000,
    weight: 0.32,
    averagePrice: 165.5,
    lastPrice: 175,
    lastCob: "2026-03-18"
  },
  {
    recordId: 2,
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    productId: 1002,
    productName: "Microsoft Corp",
    currency: "USD",
    assetClass: "Equity",
    region: "North America",
    subRegion: "United States",
    sector: "Information Technology",
    subSector: "Software",
    productType: "Stock",
    exchangeName: "NASDAQ",
    contract: 2000,
    position: 825000,
    weight: 0.30,
    averagePrice: 380,
    lastPrice: 412,
    lastCob: "2026-03-18"
  },
  {
    recordId: 3,
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    productId: 1003,
    productName: "Amazon.com Inc",
    currency: "USD",
    assetClass: "Equity",
    region: "North America",
    subRegion: "United States",
    sector: "Consumer Discretionary",
    subSector: "E-Commerce",
    productType: "Stock",
    exchangeName: "NASDAQ",
    contract: 400,
    position: 720000,
    weight: 0.26,
    averagePrice: 1700,
    lastPrice: 1800,
    lastCob: "2026-03-18"
  },
  {
    recordId: 4,
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    productId: 1004,
    productName: "NVIDIA Corp",
    currency: "USD",
    assetClass: "Equity",
    region: "North America",
    subRegion: "United States",
    sector: "Information Technology",
    subSector: "Semiconductors",
    productType: "Stock",
    exchangeName: "NASDAQ",
    contract: 1500,
    position: 600000,
    weight: 0.22,
    averagePrice: 350,
    lastPrice: 400,
    lastCob: "2026-03-18"
  },
  {
    recordId: 5,
    portfolioId: 1,
    portfolioName: "US Growth Portfolio",
    productId: 1005,
    productName: "Cash USD",
    currency: "USD",
    assetClass: "Cash",
    region: "North America",
    subRegion: "United States",
    sector: "Cash",
    subSector: "Cash",
    productType: "Cash",
    exchangeName: null,
    contract: 50000,
    position: 50000,
    weight: 0.02,
    averagePrice: 1,
    lastPrice: 1,
    lastCob: "2026-03-18"
  },

  // ==============================
  // PORTFOLIO 2 — ASIA INCOME
  // ==============================
  {
    recordId: 6,
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    productId: 2001,
    productName: "DBS Group",
    currency: "SGD",
    assetClass: "Equity",
    region: "Asia",
    subRegion: "Singapore",
    sector: "Financials",
    subSector: "Banks",
    productType: "Stock",
    exchangeName: "SGX",
    contract: 10000,
    position: 320000,
    weight: 0.25,
    averagePrice: 30,
    lastPrice: 32,
    lastCob: "2026-03-18"
  },
  {
    recordId: 7,
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    productId: 2002,
    productName: "CapitaLand Integrated Commercial Trust",
    currency: "SGD",
    assetClass: "Equity",
    region: "Asia",
    subRegion: "Singapore",
    sector: "Real Estate",
    subSector: "REIT",
    productType: "Stock",
    exchangeName: "SGX",
    contract: 20000,
    position: 400000,
    weight: 0.30,
    averagePrice: 1.9,
    lastPrice: 2.0,
    lastCob: "2026-03-18"
  },
  {
    recordId: 8,
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    productId: 2003,
    productName: "Tencent Holdings",
    currency: "HKD",
    assetClass: "Equity",
    region: "Asia",
    subRegion: "China",
    sector: "Communication Services",
    subSector: "Internet",
    productType: "Stock",
    exchangeName: "HKEX",
    contract: 500,
    position: 350000,
    weight: 0.27,
    averagePrice: 350,
    lastPrice: 370,
    lastCob: "2026-03-18"
  },
  {
    recordId: 9,
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    productId: 2004,
    productName: "Singapore Government Bond 2030",
    currency: "SGD",
    assetClass: "Fixed Income",
    region: "Asia",
    subRegion: "Singapore",
    sector: "Government",
    subSector: "Bonds",
    productType: "Bond",
    exchangeName: null,
    contract: 100000,
    position: 200000,
    weight: 0.15,
    averagePrice: 100,
    lastPrice: 101,
    lastCob: "2026-03-18"
  },
  {
    recordId: 10,
    portfolioId: 2,
    portfolioName: "Asia Income Portfolio",
    productId: 2005,
    productName: "Cash SGD",
    currency: "SGD",
    assetClass: "Cash",
    region: "Asia",
    subRegion: "Singapore",
    sector: "Cash",
    subSector: "Cash",
    productType: "Cash",
    exchangeName: null,
    contract: 80000,
    position: 80000,
    weight: 0.03,
    averagePrice: 1,
    lastPrice: 1,
    lastCob: "2026-03-18"
  }
];


// ==============================
// NEWS
// ==============================
export const portfolioNews: NewsItem[] = [
  {
    id: 1,
    portfolioId: 1,
    headline: "Apple unveils next-gen AI chips",
    source: "Bloomberg",
    timestamp: "2026-03-18T10:05:00Z",
    sentiment: "positive"
  },
  {
    id: 2,
    portfolioId: 1,
    headline: "NVIDIA rallies on strong data center demand",
    source: "Reuters",
    timestamp: "2026-03-18T09:30:00Z",
    sentiment: "positive"
  },
  {
    id: 3,
    portfolioId: 1,
    headline: "Amazon faces renewed antitrust concerns",
    source: "WSJ",
    timestamp: "2026-03-18T08:45:00Z",
    sentiment: "negative"
  },
  {
    id: 4,
    portfolioId: 2,
    headline: "DBS posts record net profit",
    source: "CNA",
    timestamp: "2026-03-18T09:00:00Z",
    sentiment: "positive"
  },
  {
    id: 5,
    portfolioId: 2,
    headline: "Singapore REITs see renewed investor interest",
    source: "Business Times",
    timestamp: "2026-03-18T08:30:00Z",
    sentiment: "neutral"
  }
];

// ==============================
// PERFORMANCE
// ==============================
export const portfolioPerformance: PerformanceEntry[] = [
  // ==============================
  // PORTFOLIO 1 - US GROWTH (1 Year)
  // ==============================
  // March 2025
  {
    portfolioId: 1,
    cobDate: "2025-03-17",
    nav: 2100000,
    normalizedNav: 100,
    dtdChange: 0.0,
    mtdChange: 0.0,
    qtdChange: 0.0,
    ytdChange: 0.0
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-18",
    nav: 2115000,
    normalizedNav: 100.71,
    dtdChange: 0.0071,
    mtdChange: 0.0071,
    qtdChange: 0.0071,
    ytdChange: 0.0071
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-19",
    nav: 2128000,
    normalizedNav: 101.33,
    dtdChange: 0.0062,
    mtdChange: 0.0133,
    qtdChange: 0.0133,
    ytdChange: 0.0133
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-20",
    nav: 2132000,
    normalizedNav: 101.52,
    dtdChange: 0.0019,
    mtdChange: 0.0152,
    qtdChange: 0.0152,
    ytdChange: 0.0152
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-21",
    nav: 2145000,
    normalizedNav: 102.14,
    dtdChange: 0.0062,
    mtdChange: 0.0214,
    qtdChange: 0.0214,
    ytdChange: 0.0214
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-22",
    nav: 2138000,
    normalizedNav: 101.81,
    dtdChange: -0.0033,
    mtdChange: 0.0181,
    qtdChange: 0.0181,
    ytdChange: 0.0181
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-23",
    nav: 2150000,
    normalizedNav: 102.38,
    dtdChange: 0.0057,
    mtdChange: 0.0238,
    qtdChange: 0.0238,
    ytdChange: 0.0238
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-24",
    nav: 2162000,
    normalizedNav: 102.95,
    dtdChange: 0.0057,
    mtdChange: 0.0295,
    qtdChange: 0.0295,
    ytdChange: 0.0295
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-25",
    nav: 2175000,
    normalizedNav: 103.57,
    dtdChange: 0.0062,
    mtdChange: 0.0357,
    qtdChange: 0.0357,
    ytdChange: 0.0357
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-26",
    nav: 2181000,
    normalizedNav: 103.86,
    dtdChange: 0.0029,
    mtdChange: 0.0386,
    qtdChange: 0.0386,
    ytdChange: 0.0386
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-27",
    nav: 2178000,
    normalizedNav: 103.71,
    dtdChange: -0.0015,
    mtdChange: 0.0371,
    qtdChange: 0.0371,
    ytdChange: 0.0371
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-28",
    nav: 2190000,
    normalizedNav: 104.29,
    dtdChange: 0.0058,
    mtdChange: 0.0429,
    qtdChange: 0.0429,
    ytdChange: 0.0429
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-29",
    nav: 2205000,
    normalizedNav: 105.00,
    dtdChange: 0.0071,
    mtdChange: 0.0500,
    qtdChange: 0.0500,
    ytdChange: 0.0500
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-30",
    nav: 2212000,
    normalizedNav: 105.33,
    dtdChange: 0.0033,
    mtdChange: 0.0533,
    qtdChange: 0.0533,
    ytdChange: 0.0533
  },
  {
    portfolioId: 1,
    cobDate: "2025-03-31",
    nav: 2220000,
    normalizedNav: 105.71,
    dtdChange: 0.0038,
    mtdChange: 0.0571,
    qtdChange: 0.0571,
    ytdChange: 0.0571
  },
  
  // April 2025
  {
    portfolioId: 1,
    cobDate: "2025-04-01",
    nav: 2235000,
    normalizedNav: 106.43,
    dtdChange: 0.0072,
    mtdChange: 0.0072,
    qtdChange: 0.0643,
    ytdChange: 0.0643
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-02",
    nav: 2248000,
    normalizedNav: 107.05,
    dtdChange: 0.0062,
    mtdChange: 0.0134,
    qtdChange: 0.0705,
    ytdChange: 0.0705
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-03",
    nav: 2242000,
    normalizedNav: 106.76,
    dtdChange: -0.0029,
    mtdChange: 0.0105,
    qtdChange: 0.0676,
    ytdChange: 0.0676
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-04",
    nav: 2255000,
    normalizedNav: 107.38,
    dtdChange: 0.0062,
    mtdChange: 0.0167,
    qtdChange: 0.0738,
    ytdChange: 0.0738
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-05",
    nav: 2269000,
    normalizedNav: 108.05,
    dtdChange: 0.0067,
    mtdChange: 0.0234,
    qtdChange: 0.0805,
    ytdChange: 0.0805
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-06",
    nav: 2275000,
    normalizedNav: 108.33,
    dtdChange: 0.0028,
    mtdChange: 0.0262,
    qtdChange: 0.0833,
    ytdChange: 0.0833
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-07",
    nav: 2268000,
    normalizedNav: 108.00,
    dtdChange: -0.0033,
    mtdChange: 0.0229,
    qtdChange: 0.0800,
    ytdChange: 0.0800
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-08",
    nav: 2280000,
    normalizedNav: 108.57,
    dtdChange: 0.0057,
    mtdChange: 0.0286,
    qtdChange: 0.0857,
    ytdChange: 0.0857
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-09",
    nav: 2295000,
    normalizedNav: 109.29,
    dtdChange: 0.0072,
    mtdChange: 0.0358,
    qtdChange: 0.0929,
    ytdChange: 0.0929
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-10",
    nav: 2302000,
    normalizedNav: 109.62,
    dtdChange: 0.0033,
    mtdChange: 0.0391,
    qtdChange: 0.0962,
    ytdChange: 0.0962
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-11",
    nav: 2310000,
    normalizedNav: 110.00,
    dtdChange: 0.0038,
    mtdChange: 0.0429,
    qtdChange: 0.1000,
    ytdChange: 0.1000
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-12",
    nav: 2325000,
    normalizedNav: 110.71,
    dtdChange: 0.0071,
    mtdChange: 0.0500,
    qtdChange: 0.1071,
    ytdChange: 0.1071
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-13",
    nav: 2332000,
    normalizedNav: 111.05,
    dtdChange: 0.0034,
    mtdChange: 0.0534,
    qtdChange: 0.1105,
    ytdChange: 0.1105
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-14",
    nav: 2340000,
    normalizedNav: 111.43,
    dtdChange: 0.0038,
    mtdChange: 0.0572,
    qtdChange: 0.1143,
    ytdChange: 0.1143
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-15",
    nav: 2355000,
    normalizedNav: 112.14,
    dtdChange: 0.0071,
    mtdChange: 0.0643,
    qtdChange: 0.1214,
    ytdChange: 0.1214
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-16",
    nav: 2362000,
    normalizedNav: 112.48,
    dtdChange: 0.0034,
    mtdChange: 0.0677,
    qtdChange: 0.1248,
    ytdChange: 0.1248
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-17",
    nav: 2370000,
    normalizedNav: 112.86,
    dtdChange: 0.0038,
    mtdChange: 0.0715,
    qtdChange: 0.1286,
    ytdChange: 0.1286
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-18",
    nav: 2385000,
    normalizedNav: 113.57,
    dtdChange: 0.0071,
    mtdChange: 0.0786,
    qtdChange: 0.1357,
    ytdChange: 0.1357
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-19",
    nav: 2392000,
    normalizedNav: 113.90,
    dtdChange: 0.0033,
    mtdChange: 0.0819,
    qtdChange: 0.1390,
    ytdChange: 0.1390
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-20",
    nav: 2400000,
    normalizedNav: 114.29,
    dtdChange: 0.0039,
    mtdChange: 0.0858,
    qtdChange: 0.1429,
    ytdChange: 0.1429
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-21",
    nav: 2415000,
    normalizedNav: 115.00,
    dtdChange: 0.0071,
    mtdChange: 0.0929,
    qtdChange: 0.1500,
    ytdChange: 0.1500
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-22",
    nav: 2422000,
    normalizedNav: 115.33,
    dtdChange: 0.0033,
    mtdChange: 0.0962,
    qtdChange: 0.1533,
    ytdChange: 0.1533
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-23",
    nav: 2430000,
    normalizedNav: 115.71,
    dtdChange: 0.0038,
    mtdChange: 0.1000,
    qtdChange: 0.1571,
    ytdChange: 0.1571
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-24",
    nav: 2445000,
    normalizedNav: 116.43,
    dtdChange: 0.0072,
    mtdChange: 0.1072,
    qtdChange: 0.1643,
    ytdChange: 0.1643
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-25",
    nav: 2452000,
    normalizedNav: 116.76,
    dtdChange: 0.0033,
    mtdChange: 0.1105,
    qtdChange: 0.1676,
    ytdChange: 0.1676
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-26",
    nav: 2460000,
    normalizedNav: 117.14,
    dtdChange: 0.0038,
    mtdChange: 0.1143,
    qtdChange: 0.1714,
    ytdChange: 0.1714
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-27",
    nav: 2475000,
    normalizedNav: 117.86,
    dtdChange: 0.0072,
    mtdChange: 0.1215,
    qtdChange: 0.1786,
    ytdChange: 0.1786
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-28",
    nav: 2482000,
    normalizedNav: 118.19,
    dtdChange: 0.0033,
    mtdChange: 0.1248,
    qtdChange: 0.1819,
    ytdChange: 0.1819
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-29",
    nav: 2490000,
    normalizedNav: 118.57,
    dtdChange: 0.0038,
    mtdChange: 0.1286,
    qtdChange: 0.1857,
    ytdChange: 0.1857
  },
  {
    portfolioId: 1,
    cobDate: "2025-04-30",
    nav: 2505000,
    normalizedNav: 119.29,
    dtdChange: 0.0072,
    mtdChange: 0.1358,
    qtdChange: 0.1929,
    ytdChange: 0.1929
  },
  
  // May 2025
  {
    portfolioId: 1,
    cobDate: "2025-05-01",
    nav: 2515000,
    normalizedNav: 119.76,
    dtdChange: 0.0047,
    mtdChange: 0.0047,
    qtdChange: 0.1976,
    ytdChange: 0.1976
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-02",
    nav: 2528000,
    normalizedNav: 120.38,
    dtdChange: 0.0062,
    mtdChange: 0.0109,
    qtdChange: 0.2038,
    ytdChange: 0.2038
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-03",
    nav: 2532000,
    normalizedNav: 120.57,
    dtdChange: 0.0019,
    mtdChange: 0.0128,
    qtdChange: 0.2057,
    ytdChange: 0.2057
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-04",
    nav: 2545000,
    normalizedNav: 121.19,
    dtdChange: 0.0062,
    mtdChange: 0.0190,
    qtdChange: 0.2119,
    ytdChange: 0.2119
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-05",
    nav: 2558000,
    normalizedNav: 121.81,
    dtdChange: 0.0062,
    mtdChange: 0.0252,
    qtdChange: 0.2181,
    ytdChange: 0.2181
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-06",
    nav: 2562000,
    normalizedNav: 122.00,
    dtdChange: 0.0019,
    mtdChange: 0.0271,
    qtdChange: 0.2200,
    ytdChange: 0.2200
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-07",
    nav: 2575000,
    normalizedNav: 122.62,
    dtdChange: 0.0062,
    mtdChange: 0.0333,
    qtdChange: 0.2262,
    ytdChange: 0.2262
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-08",
    nav: 2588000,
    normalizedNav: 123.24,
    dtdChange: 0.0062,
    mtdChange: 0.0395,
    qtdChange: 0.2324,
    ytdChange: 0.2324
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-09",
    nav: 2592000,
    normalizedNav: 123.43,
    dtdChange: 0.0019,
    mtdChange: 0.0414,
    qtdChange: 0.2343,
    ytdChange: 0.2343
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-10",
    nav: 2605000,
    normalizedNav: 124.05,
    dtdChange: 0.0062,
    mtdChange: 0.0476,
    qtdChange: 0.2405,
    ytdChange: 0.2405
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-11",
    nav: 2618000,
    normalizedNav: 124.67,
    dtdChange: 0.0062,
    mtdChange: 0.0538,
    qtdChange: 0.2467,
    ytdChange: 0.2467
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-12",
    nav: 2622000,
    normalizedNav: 124.86,
    dtdChange: 0.0019,
    mtdChange: 0.0557,
    qtdChange: 0.2486,
    ytdChange: 0.2486
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-13",
    nav: 2635000,
    normalizedNav: 125.48,
    dtdChange: 0.0062,
    mtdChange: 0.0619,
    qtdChange: 0.2548,
    ytdChange: 0.2548
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-14",
    nav: 2648000,
    normalizedNav: 126.10,
    dtdChange: 0.0062,
    mtdChange: 0.0681,
    qtdChange: 0.2610,
    ytdChange: 0.2610
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-15",
    nav: 2652000,
    normalizedNav: 126.29,
    dtdChange: 0.0019,
    mtdChange: 0.0700,
    qtdChange: 0.2629,
    ytdChange: 0.2629
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-16",
    nav: 2665000,
    normalizedNav: 126.90,
    dtdChange: 0.0061,
    mtdChange: 0.0761,
    qtdChange: 0.2690,
    ytdChange: 0.2690
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-17",
    nav: 2678000,
    normalizedNav: 127.52,
    dtdChange: 0.0062,
    mtdChange: 0.0823,
    qtdChange: 0.2752,
    ytdChange: 0.2752
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-18",
    nav: 2682000,
    normalizedNav: 127.71,
    dtdChange: 0.0019,
    mtdChange: 0.0842,
    qtdChange: 0.2771,
    ytdChange: 0.2771
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-19",
    nav: 2695000,
    normalizedNav: 128.33,
    dtdChange: 0.0062,
    mtdChange: 0.0904,
    qtdChange: 0.2833,
    ytdChange: 0.2833
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-20",
    nav: 2708000,
    normalizedNav: 128.95,
    dtdChange: 0.0062,
    mtdChange: 0.0966,
    qtdChange: 0.2895,
    ytdChange: 0.2895
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-21",
    nav: 2712000,
    normalizedNav: 129.14,
    dtdChange: 0.0019,
    mtdChange: 0.0985,
    qtdChange: 0.2914,
    ytdChange: 0.2914
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-22",
    nav: 2725000,
    normalizedNav: 129.76,
    dtdChange: 0.0062,
    mtdChange: 0.1047,
    qtdChange: 0.2976,
    ytdChange: 0.2976
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-23",
    nav: 2738000,
    normalizedNav: 130.38,
    dtdChange: 0.0062,
    mtdChange: 0.1109,
    qtdChange: 0.3038,
    ytdChange: 0.3038
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-24",
    nav: 2742000,
    normalizedNav: 130.57,
    dtdChange: 0.0019,
    mtdChange: 0.1128,
    qtdChange: 0.3057,
    ytdChange: 0.3057
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-25",
    nav: 2755000,
    normalizedNav: 131.19,
    dtdChange: 0.0062,
    mtdChange: 0.1190,
    qtdChange: 0.3119,
    ytdChange: 0.3119
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-26",
    nav: 2768000,
    normalizedNav: 131.81,
    dtdChange: 0.0062,
    mtdChange: 0.1252,
    qtdChange: 0.3181,
    ytdChange: 0.3181
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-27",
    nav: 2772000,
    normalizedNav: 132.00,
    dtdChange: 0.0019,
    mtdChange: 0.1271,
    qtdChange: 0.3200,
    ytdChange: 0.3200
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-28",
    nav: 2785000,
    normalizedNav: 132.62,
    dtdChange: 0.0062,
    mtdChange: 0.1333,
    qtdChange: 0.3262,
    ytdChange: 0.3262
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-29",
    nav: 2798000,
    normalizedNav: 133.24,
    dtdChange: 0.0062,
    mtdChange: 0.1395,
    qtdChange: 0.3324,
    ytdChange: 0.3324
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-30",
    nav: 2802000,
    normalizedNav: 133.43,
    dtdChange: 0.0019,
    mtdChange: 0.1414,
    qtdChange: 0.3343,
    ytdChange: 0.3343
  },
  {
    portfolioId: 1,
    cobDate: "2025-05-31",
    nav: 2815000,
    normalizedNav: 134.05,
    dtdChange: 0.0062,
    mtdChange: 0.1476,
    qtdChange: 0.3405,
    ytdChange: 0.3405
  },
  
  // June 2025
  {
    portfolioId: 1,
    cobDate: "2025-06-01",
    nav: 2825000,
    normalizedNav: 134.52,
    dtdChange: 0.0047,
    mtdChange: 0.0047,
    qtdChange: 0.3452,
    ytdChange: 0.3452
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-02",
    nav: 2838000,
    normalizedNav: 135.14,
    dtdChange: 0.0062,
    mtdChange: 0.0109,
    qtdChange: 0.3514,
    ytdChange: 0.3514
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-03",
    nav: 2842000,
    normalizedNav: 135.33,
    dtdChange: 0.0019,
    mtdChange: 0.0128,
    qtdChange: 0.3533,
    ytdChange: 0.3533
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-04",
    nav: 2855000,
    normalizedNav: 135.95,
    dtdChange: 0.0062,
    mtdChange: 0.0190,
    qtdChange: 0.3595,
    ytdChange: 0.3595
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-05",
    nav: 2868000,
    normalizedNav: 136.57,
    dtdChange: 0.0062,
    mtdChange: 0.0252,
    qtdChange: 0.3657,
    ytdChange: 0.3657
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-06",
    nav: 2872000,
    normalizedNav: 136.76,
    dtdChange: 0.0019,
    mtdChange: 0.0271,
    qtdChange: 0.3676,
    ytdChange: 0.3676
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-07",
    nav: 2885000,
    normalizedNav: 137.38,
    dtdChange: 0.0062,
    mtdChange: 0.0333,
    qtdChange: 0.3738,
    ytdChange: 0.3738
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-08",
    nav: 2898000,
    normalizedNav: 138.00,
    dtdChange: 0.0062,
    mtdChange: 0.0395,
    qtdChange: 0.3800,
    ytdChange: 0.3800
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-09",
    nav: 2902000,
    normalizedNav: 138.19,
    dtdChange: 0.0019,
    mtdChange: 0.0414,
    qtdChange: 0.3819,
    ytdChange: 0.3819
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-10",
    nav: 2915000,
    normalizedNav: 138.81,
    dtdChange: 0.0062,
    mtdChange: 0.0476,
    qtdChange: 0.3881,
    ytdChange: 0.3881
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-11",
    nav: 2928000,
    normalizedNav: 139.43,
    dtdChange: 0.0062,
    mtdChange: 0.0538,
    qtdChange: 0.3943,
    ytdChange: 0.3943
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-12",
    nav: 2932000,
    normalizedNav: 139.62,
    dtdChange: 0.0019,
    mtdChange: 0.0557,
    qtdChange: 0.3962,
    ytdChange: 0.3962
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-13",
    nav: 2945000,
    normalizedNav: 140.24,
    dtdChange: 0.0062,
    mtdChange: 0.0619,
    qtdChange: 0.4024,
    ytdChange: 0.4024
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-14",
    nav: 2958000,
    normalizedNav: 140.86,
    dtdChange: 0.0062,
    mtdChange: 0.0681,
    qtdChange: 0.4086,
    ytdChange: 0.4086
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-15",
    nav: 2962000,
    normalizedNav: 141.05,
    dtdChange: 0.0019,
    mtdChange: 0.0700,
    qtdChange: 0.4105,
    ytdChange: 0.4105
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-16",
    nav: 2975000,
    normalizedNav: 141.67,
    dtdChange: 0.0062,
    mtdChange: 0.0762,
    qtdChange: 0.4167,
    ytdChange: 0.4167
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-17",
    nav: 2988000,
    normalizedNav: 142.29,
    dtdChange: 0.0062,
    mtdChange: 0.0824,
    qtdChange: 0.4229,
    ytdChange: 0.4229
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-18",
    nav: 2992000,
    normalizedNav: 142.48,
    dtdChange: 0.0019,
    mtdChange: 0.0843,
    qtdChange: 0.4248,
    ytdChange: 0.4248
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-19",
    nav: 3005000,
    normalizedNav: 143.10,
    dtdChange: 0.0062,
    mtdChange: 0.0905,
    qtdChange: 0.4310,
    ytdChange: 0.4310
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-20",
    nav: 3018000,
    normalizedNav: 143.71,
    dtdChange: 0.0061,
    mtdChange: 0.0966,
    qtdChange: 0.4371,
    ytdChange: 0.4371
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-21",
    nav: 3022000,
    normalizedNav: 143.90,
    dtdChange: 0.0019,
    mtdChange: 0.0985,
    qtdChange: 0.4390,
    ytdChange: 0.4390
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-22",
    nav: 3035000,
    normalizedNav: 144.52,
    dtdChange: 0.0062,
    mtdChange: 0.1047,
    qtdChange: 0.4452,
    ytdChange: 0.4452
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-23",
    nav: 3048000,
    normalizedNav: 145.14,
    dtdChange: 0.0062,
    mtdChange: 0.1109,
    qtdChange: 0.4514,
    ytdChange: 0.4514
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-24",
    nav: 3052000,
    normalizedNav: 145.33,
    dtdChange: 0.0019,
    mtdChange: 0.1128,
    qtdChange: 0.4533,
    ytdChange: 0.4533
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-25",
    nav: 3065000,
    normalizedNav: 145.95,
    dtdChange: 0.0062,
    mtdChange: 0.1190,
    qtdChange: 0.4595,
    ytdChange: 0.4595
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-26",
    nav: 3078000,
    normalizedNav: 146.57,
    dtdChange: 0.0062,
    mtdChange: 0.1252,
    qtdChange: 0.4657,
    ytdChange: 0.4657
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-27",
    nav: 3082000,
    normalizedNav: 146.76,
    dtdChange: 0.0019,
    mtdChange: 0.1271,
    qtdChange: 0.4676,
    ytdChange: 0.4676
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-28",
    nav: 3095000,
    normalizedNav: 147.38,
    dtdChange: 0.0062,
    mtdChange: 0.1333,
    qtdChange: 0.4738,
    ytdChange: 0.4738
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-29",
    nav: 3108000,
    normalizedNav: 148.00,
    dtdChange: 0.0062,
    mtdChange: 0.1395,
    qtdChange: 0.4800,
    ytdChange: 0.4800
  },
  {
    portfolioId: 1,
    cobDate: "2025-06-30",
    nav: 3112000,
    normalizedNav: 148.19,
    dtdChange: 0.0019,
    mtdChange: 0.1414,
    qtdChange: 0.4819,
    ytdChange: 0.4819
  },
  
  // July 2025 - Market correction
  {
    portfolioId: 1,
    cobDate: "2025-07-01",
    nav: 3100000,
    normalizedNav: 147.62,
    dtdChange: -0.0057,
    mtdChange: -0.0057,
    qtdChange: 0.4762,
    ytdChange: 0.4762
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-02",
    nav: 3085000,
    normalizedNav: 146.90,
    dtdChange: -0.0072,
    mtdChange: -0.0129,
    qtdChange: 0.4690,
    ytdChange: 0.4690
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-03",
    nav: 3072000,
    normalizedNav: 146.29,
    dtdChange: -0.0061,
    mtdChange: -0.0190,
    qtdChange: 0.4629,
    ytdChange: 0.4629
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-04",
    nav: 3060000,
    normalizedNav: 145.71,
    dtdChange: -0.0058,
    mtdChange: -0.0248,
    qtdChange: 0.4571,
    ytdChange: 0.4571
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-05",
    nav: 3050000,
    normalizedNav: 145.24,
    dtdChange: -0.0047,
    mtdChange: -0.0295,
    qtdChange: 0.4524,
    ytdChange: 0.4524
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-06",
    nav: 3045000,
    normalizedNav: 145.00,
    dtdChange: -0.0024,
    mtdChange: -0.0319,
    qtdChange: 0.4500,
    ytdChange: 0.4500
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-07",
    nav: 3055000,
    normalizedNav: 145.48,
    dtdChange: 0.0048,
    mtdChange: -0.0271,
    qtdChange: 0.4548,
    ytdChange: 0.4548
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-08",
    nav: 3068000,
    normalizedNav: 146.10,
    dtdChange: 0.0062,
    mtdChange: -0.0209,
    qtdChange: 0.4610,
    ytdChange: 0.4610
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-09",
    nav: 3075000,
    normalizedNav: 146.43,
    dtdChange: 0.0033,
    mtdChange: -0.0176,
    qtdChange: 0.4643,
    ytdChange: 0.4643
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-10",
    nav: 3082000,
    normalizedNav: 146.76,
    dtdChange: 0.0033,
    mtdChange: -0.0143,
    qtdChange: 0.4676,
    ytdChange: 0.4676
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-11",
    nav: 3090000,
    normalizedNav: 147.14,
    dtdChange: 0.0038,
    mtdChange: -0.0105,
    qtdChange: 0.4714,
    ytdChange: 0.4714
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-12",
    nav: 3100000,
    normalizedNav: 147.62,
    dtdChange: 0.0048,
    mtdChange: -0.0057,
    qtdChange: 0.4762,
    ytdChange: 0.4762
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-13",
    nav: 3115000,
    normalizedNav: 148.33,
    dtdChange: 0.0071,
    mtdChange: 0.0014,
    qtdChange: 0.4833,
    ytdChange: 0.4833
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-14",
    nav: 3128000,
    normalizedNav: 148.95,
    dtdChange: 0.0062,
    mtdChange: 0.0076,
    qtdChange: 0.4895,
    ytdChange: 0.4895
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-15",
    nav: 3135000,
    normalizedNav: 149.29,
    dtdChange: 0.0034,
    mtdChange: 0.0110,
    qtdChange: 0.4929,
    ytdChange: 0.4929
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-16",
    nav: 3142000,
    normalizedNav: 149.62,
    dtdChange: 0.0033,
    mtdChange: 0.0143,
    qtdChange: 0.4962,
    ytdChange: 0.4962
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-17",
    nav: 3150000,
    normalizedNav: 150.00,
    dtdChange: 0.0038,
    mtdChange: 0.0181,
    qtdChange: 0.5000,
    ytdChange: 0.5000
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-18",
    nav: 3165000,
    normalizedNav: 150.71,
    dtdChange: 0.0071,
    mtdChange: 0.0252,
    qtdChange: 0.5071,
    ytdChange: 0.5071
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-19",
    nav: 3178000,
    normalizedNav: 151.33,
    dtdChange: 0.0062,
    mtdChange: 0.0314,
    qtdChange: 0.5133,
    ytdChange: 0.5133
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-20",
    nav: 3185000,
    normalizedNav: 151.67,
    dtdChange: 0.0034,
    mtdChange: 0.0348,
    qtdChange: 0.5167,
    ytdChange: 0.5167
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-21",
    nav: 3192000,
    normalizedNav: 152.00,
    dtdChange: 0.0033,
    mtdChange: 0.0381,
    qtdChange: 0.5200,
    ytdChange: 0.5200
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-22",
    nav: 3200000,
    normalizedNav: 152.38,
    dtdChange: 0.0038,
    mtdChange: 0.0419,
    qtdChange: 0.5238,
    ytdChange: 0.5238
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-23",
    nav: 3215000,
    normalizedNav: 153.10,
    dtdChange: 0.0072,
    mtdChange: 0.0491,
    qtdChange: 0.5310,
    ytdChange: 0.5310
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-24",
    nav: 3228000,
    normalizedNav: 153.71,
    dtdChange: 0.0061,
    mtdChange: 0.0552,
    qtdChange: 0.5371,
    ytdChange: 0.5371
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-25",
    nav: 3235000,
    normalizedNav: 154.05,
    dtdChange: 0.0034,
    mtdChange: 0.0586,
    qtdChange: 0.5405,
    ytdChange: 0.5405
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-26",
    nav: 3242000,
    normalizedNav: 154.38,
    dtdChange: 0.0033,
    mtdChange: 0.0619,
    qtdChange: 0.5438,
    ytdChange: 0.5438
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-27",
    nav: 3250000,
    normalizedNav: 154.76,
    dtdChange: 0.0038,
    mtdChange: 0.0657,
    qtdChange: 0.5476,
    ytdChange: 0.5476
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-28",
    nav: 3265000,
    normalizedNav: 155.48,
    dtdChange: 0.0072,
    mtdChange: 0.0729,
    qtdChange: 0.5548,
    ytdChange: 0.5548
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-29",
    nav: 3278000,
    normalizedNav: 156.10,
    dtdChange: 0.0062,
    mtdChange: 0.0791,
    qtdChange: 0.5610,
    ytdChange: 0.5610
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-30",
    nav: 3285000,
    normalizedNav: 156.43,
    dtdChange: 0.0033,
    mtdChange: 0.0824,
    qtdChange: 0.5643,
    ytdChange: 0.5643
  },
  {
    portfolioId: 1,
    cobDate: "2025-07-31",
    nav: 3292000,
    normalizedNav: 156.76,
    dtdChange: 0.0033,
    mtdChange: 0.0857,
    qtdChange: 0.5676,
    ytdChange: 0.5676
  },
  
  // August 2025 - Strong growth
  {
    portfolioId: 1,
    cobDate: "2025-08-01",
    nav: 3305000,
    normalizedNav: 157.38,
    dtdChange: 0.0062,
    mtdChange: 0.0062,
    qtdChange: 0.5738,
    ytdChange: 0.5738
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-02",
    nav: 3318000,
    normalizedNav: 158.00,
    dtdChange: 0.0062,
    mtdChange: 0.0124,
    qtdChange: 0.5800,
    ytdChange: 0.5800
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-03",
    nav: 3325000,
    normalizedNav: 158.33,
    dtdChange: 0.0033,
    mtdChange: 0.0157,
    qtdChange: 0.5833,
    ytdChange: 0.5833
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-04",
    nav: 3332000,
    normalizedNav: 158.67,
    dtdChange: 0.0034,
    mtdChange: 0.0191,
    qtdChange: 0.5867,
    ytdChange: 0.5867
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-05",
    nav: 3345000,
    normalizedNav: 159.29,
    dtdChange: 0.0062,
    mtdChange: 0.0253,
    qtdChange: 0.5929,
    ytdChange: 0.5929
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-06",
    nav: 3358000,
    normalizedNav: 159.90,
    dtdChange: 0.0061,
    mtdChange: 0.0314,
    qtdChange: 0.5990,
    ytdChange: 0.5990
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-07",
    nav: 3365000,
    normalizedNav: 160.24,
    dtdChange: 0.0034,
    mtdChange: 0.0348,
    qtdChange: 0.6024,
    ytdChange: 0.6024
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-08",
    nav: 3372000,
    normalizedNav: 160.57,
    dtdChange: 0.0033,
    mtdChange: 0.0381,
    qtdChange: 0.6057,
    ytdChange: 0.6057
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-09",
    nav: 3385000,
    normalizedNav: 161.19,
    dtdChange: 0.0062,
    mtdChange: 0.0443,
    qtdChange: 0.6119,
    ytdChange: 0.6119
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-10",
    nav: 3398000,
    normalizedNav: 161.81,
    dtdChange: 0.0062,
    mtdChange: 0.0505,
    qtdChange: 0.6181,
    ytdChange: 0.6181
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-11",
    nav: 3405000,
    normalizedNav: 162.14,
    dtdChange: 0.0033,
    mtdChange: 0.0538,
    qtdChange: 0.6214,
    ytdChange: 0.6214
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-12",
    nav: 3412000,
    normalizedNav: 162.48,
    dtdChange: 0.0034,
    mtdChange: 0.0572,
    qtdChange: 0.6248,
    ytdChange: 0.6248
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-13",
    nav: 3425000,
    normalizedNav: 163.10,
    dtdChange: 0.0062,
    mtdChange: 0.0634,
    qtdChange: 0.6310,
    ytdChange: 0.6310
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-14",
    nav: 3438000,
    normalizedNav: 163.71,
    dtdChange: 0.0061,
    mtdChange: 0.0695,
    qtdChange: 0.6371,
    ytdChange: 0.6371
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-15",
    nav: 3445000,
    normalizedNav: 164.05,
    dtdChange: 0.0034,
    mtdChange: 0.0729,
    qtdChange: 0.6405,
    ytdChange: 0.6405
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-16",
    nav: 3452000,
    normalizedNav: 164.38,
    dtdChange: 0.0033,
    mtdChange: 0.0762,
    qtdChange: 0.6438,
    ytdChange: 0.6438
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-17",
    nav: 3465000,
    normalizedNav: 165.00,
    dtdChange: 0.0062,
    mtdChange: 0.0824,
    qtdChange: 0.6500,
    ytdChange: 0.6500
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-18",
    nav: 3478000,
    normalizedNav: 165.62,
    dtdChange: 0.0062,
    mtdChange: 0.0886,
    qtdChange: 0.6562,
    ytdChange: 0.6562
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-19",
    nav: 3485000,
    normalizedNav: 165.95,
    dtdChange: 0.0033,
    mtdChange: 0.0919,
    qtdChange: 0.6595,
    ytdChange: 0.6595
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-20",
    nav: 3492000,
    normalizedNav: 166.29,
    dtdChange: 0.0034,
    mtdChange: 0.0953,
    qtdChange: 0.6629,
    ytdChange: 0.6629
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-21",
    nav: 3505000,
    normalizedNav: 166.90,
    dtdChange: 0.0061,
    mtdChange: 0.1014,
    qtdChange: 0.6690,
    ytdChange: 0.6690
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-22",
    nav: 3518000,
    normalizedNav: 167.52,
    dtdChange: 0.0062,
    mtdChange: 0.1076,
    qtdChange: 0.6752,
    ytdChange: 0.6752
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-23",
    nav: 3525000,
    normalizedNav: 167.86,
    dtdChange: 0.0034,
    mtdChange: 0.1110,
    qtdChange: 0.6786,
    ytdChange: 0.6786
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-24",
    nav: 3532000,
    normalizedNav: 168.19,
    dtdChange: 0.0033,
    mtdChange: 0.1143,
    qtdChange: 0.6819,
    ytdChange: 0.6819
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-25",
    nav: 3545000,
    normalizedNav: 168.81,
    dtdChange: 0.0062,
    mtdChange: 0.1205,
    qtdChange: 0.6881,
    ytdChange: 0.6881
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-26",
    nav: 3558000,
    normalizedNav: 169.43,
    dtdChange: 0.0062,
    mtdChange: 0.1267,
    qtdChange: 0.6943,
    ytdChange: 0.6943
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-27",
    nav: 3565000,
    normalizedNav: 169.76,
    dtdChange: 0.0033,
    mtdChange: 0.1300,
    qtdChange: 0.6976,
    ytdChange: 0.6976
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-28",
    nav: 3572000,
    normalizedNav: 170.10,
    dtdChange: 0.0034,
    mtdChange: 0.1334,
    qtdChange: 0.7010,
    ytdChange: 0.7010
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-29",
    nav: 3585000,
    normalizedNav: 170.71,
    dtdChange: 0.0061,
    mtdChange: 0.1395,
    qtdChange: 0.7071,
    ytdChange: 0.7071
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-30",
    nav: 3598000,
    normalizedNav: 171.33,
    dtdChange: 0.0062,
    mtdChange: 0.1457,
    qtdChange: 0.7133,
    ytdChange: 0.7133
  },
  {
    portfolioId: 1,
    cobDate: "2025-08-31",
    nav: 3605000,
    normalizedNav: 171.67,
    dtdChange: 0.0034,
    mtdChange: 0.1491,
    qtdChange: 0.7167,
    ytdChange: 0.7167
  },
  
  // September 2025 - Continued growth
  {
    portfolioId: 1,
    cobDate: "2025-09-01",
    nav: 3620000,
    normalizedNav: 172.38,
    dtdChange: 0.0071,
    mtdChange: 0.0071,
    qtdChange: 0.7238,
    ytdChange: 0.7238
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-02",
    nav: 3635000,
    normalizedNav: 173.10,
    dtdChange: 0.0072,
    mtdChange: 0.0143,
    qtdChange: 0.7310,
    ytdChange: 0.7310
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-03",
    nav: 3648000,
    normalizedNav: 173.71,
    dtdChange: 0.0061,
    mtdChange: 0.0204,
    qtdChange: 0.7371,
    ytdChange: 0.7371
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-04",
    nav: 3660000,
    normalizedNav: 174.29,
    dtdChange: 0.0058,
    mtdChange: 0.0262,
    qtdChange: 0.7429,
    ytdChange: 0.7429
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-05",
    nav: 3675000,
    normalizedNav: 175.00,
    dtdChange: 0.0071,
    mtdChange: 0.0333,
    qtdChange: 0.7500,
    ytdChange: 0.7500
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-06",
    nav: 3688000,
    normalizedNav: 175.62,
    dtdChange: 0.0062,
    mtdChange: 0.0395,
    qtdChange: 0.7562,
    ytdChange: 0.7562
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-07",
    nav: 3700000,
    normalizedNav: 176.19,
    dtdChange: 0.0057,
    mtdChange: 0.0452,
    qtdChange: 0.7619,
    ytdChange: 0.7619
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-08",
    nav: 3715000,
    normalizedNav: 176.90,
    dtdChange: 0.0071,
    mtdChange: 0.0523,
    qtdChange: 0.7690,
    ytdChange: 0.7690
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-09",
    nav: 3728000,
    normalizedNav: 177.52,
    dtdChange: 0.0062,
    mtdChange: 0.0585,
    qtdChange: 0.7752,
    ytdChange: 0.7752
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-10",
    nav: 3740000,
    normalizedNav: 178.10,
    dtdChange: 0.0058,
    mtdChange: 0.0643,
    qtdChange: 0.7810,
    ytdChange: 0.7810
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-11",
    nav: 3755000,
    normalizedNav: 178.81,
    dtdChange: 0.0071,
    mtdChange: 0.0714,
    qtdChange: 0.7881,
    ytdChange: 0.7881
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-12",
    nav: 3768000,
    normalizedNav: 179.43,
    dtdChange: 0.0062,
    mtdChange: 0.0776,
    qtdChange: 0.7943,
    ytdChange: 0.7943
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-13",
    nav: 3780000,
    normalizedNav: 180.00,
    dtdChange: 0.0057,
    mtdChange: 0.0833,
    qtdChange: 0.8000,
    ytdChange: 0.8000
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-14",
    nav: 3795000,
    normalizedNav: 180.71,
    dtdChange: 0.0071,
    mtdChange: 0.0904,
    qtdChange: 0.8071,
    ytdChange: 0.8071
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-15",
    nav: 3808000,
    normalizedNav: 181.33,
    dtdChange: 0.0062,
    mtdChange: 0.0966,
    qtdChange: 0.8133,
    ytdChange: 0.8133
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-16",
    nav: 3820000,
    normalizedNav: 181.90,
    dtdChange: 0.0057,
    mtdChange: 0.1023,
    qtdChange: 0.8190,
    ytdChange: 0.8190
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-17",
    nav: 3835000,
    normalizedNav: 182.62,
    dtdChange: 0.0072,
    mtdChange: 0.1095,
    qtdChange: 0.8262,
    ytdChange: 0.8262
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-18",
    nav: 3848000,
    normalizedNav: 183.24,
    dtdChange: 0.0062,
    mtdChange: 0.1157,
    qtdChange: 0.8324,
    ytdChange: 0.8324
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-19",
    nav: 3860000,
    normalizedNav: 183.81,
    dtdChange: 0.0057,
    mtdChange: 0.1214,
    qtdChange: 0.8381,
    ytdChange: 0.8381
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-20",
    nav: 3875000,
    normalizedNav: 184.52,
    dtdChange: 0.0071,
    mtdChange: 0.1285,
    qtdChange: 0.8452,
    ytdChange: 0.8452
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-21",
    nav: 3888000,
    normalizedNav: 185.14,
    dtdChange: 0.0062,
    mtdChange: 0.1347,
    qtdChange: 0.8514,
    ytdChange: 0.8514
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-22",
    nav: 3900000,
    normalizedNav: 185.71,
    dtdChange: 0.0057,
    mtdChange: 0.1404,
    qtdChange: 0.8571,
    ytdChange: 0.8571
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-23",
    nav: 3915000,
    normalizedNav: 186.43,
    dtdChange: 0.0072,
    mtdChange: 0.1476,
    qtdChange: 0.8643,
    ytdChange: 0.8643
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-24",
    nav: 3928000,
    normalizedNav: 187.05,
    dtdChange: 0.0062,
    mtdChange: 0.1538,
    qtdChange: 0.8705,
    ytdChange: 0.8705
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-25",
    nav: 3940000,
    normalizedNav: 187.62,
    dtdChange: 0.0057,
    mtdChange: 0.1595,
    qtdChange: 0.8762,
    ytdChange: 0.8762
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-26",
    nav: 3955000,
    normalizedNav: 188.33,
    dtdChange: 0.0071,
    mtdChange: 0.1666,
    qtdChange: 0.8833,
    ytdChange: 0.8833
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-27",
    nav: 3968000,
    normalizedNav: 188.95,
    dtdChange: 0.0062,
    mtdChange: 0.1728,
    qtdChange: 0.8895,
    ytdChange: 0.8895
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-28",
    nav: 3980000,
    normalizedNav: 189.52,
    dtdChange: 0.0057,
    mtdChange: 0.1785,
    qtdChange: 0.8952,
    ytdChange: 0.8952
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-29",
    nav: 3995000,
    normalizedNav: 190.24,
    dtdChange: 0.0072,
    mtdChange: 0.1857,
    qtdChange: 0.9024,
    ytdChange: 0.9024
  },
  {
    portfolioId: 1,
    cobDate: "2025-09-30",
    nav: 4000000,
    normalizedNav: 190.48,
    dtdChange: 0.0024,
    mtdChange: 0.1881,
    qtdChange: 0.9048,
    ytdChange: 0.9048
  },
  
  // October 2025 - Minor pullback
  {
    portfolioId: 1,
    cobDate: "2025-10-01",
    nav: 3990000,
    normalizedNav: 190.00,
    dtdChange: -0.0048,
    mtdChange: -0.0048,
    qtdChange: 0.9000,
    ytdChange: 0.9000
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-02",
    nav: 3980000,
    normalizedNav: 189.52,
    dtdChange: -0.0048,
    mtdChange: -0.0096,
    qtdChange: 0.8952,
    ytdChange: 0.8952
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-03",
    nav: 3975000,
    normalizedNav: 189.29,
    dtdChange: -0.0023,
    mtdChange: -0.0119,
    qtdChange: 0.8929,
    ytdChange: 0.8929
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-04",
    nav: 3985000,
    normalizedNav: 189.76,
    dtdChange: 0.0047,
    mtdChange: -0.0072,
    qtdChange: 0.8976,
    ytdChange: 0.8976
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-05",
    nav: 3995000,
    normalizedNav: 190.24,
    dtdChange: 0.0048,
    mtdChange: -0.0024,
    qtdChange: 0.9024,
    ytdChange: 0.9024
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-06",
    nav: 4005000,
    normalizedNav: 190.71,
    dtdChange: 0.0047,
    mtdChange: 0.0023,
    qtdChange: 0.9071,
    ytdChange: 0.9071
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-07",
    nav: 4015000,
    normalizedNav: 191.19,
    dtdChange: 0.0048,
    mtdChange: 0.0071,
    qtdChange: 0.9119,
    ytdChange: 0.9119
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-08",
    nav: 4025000,
    normalizedNav: 191.67,
    dtdChange: 0.0048,
    mtdChange: 0.0119,
    qtdChange: 0.9167,
    ytdChange: 0.9167
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-09",
    nav: 4035000,
    normalizedNav: 192.14,
    dtdChange: 0.0047,
    mtdChange: 0.0166,
    qtdChange: 0.9214,
    ytdChange: 0.9214
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-10",
    nav: 4045000,
    normalizedNav: 192.62,
    dtdChange: 0.0048,
    mtdChange: 0.0214,
    qtdChange: 0.9262,
    ytdChange: 0.9262
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-11",
    nav: 4055000,
    normalizedNav: 193.10,
    dtdChange: 0.0048,
    mtdChange: 0.0262,
    qtdChange: 0.9310,
    ytdChange: 0.9310
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-12",
    nav: 4065000,
    normalizedNav: 193.57,
    dtdChange: 0.0047,
    mtdChange: 0.0309,
    qtdChange: 0.9357,
    ytdChange: 0.9357
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-13",
    nav: 4075000,
    normalizedNav: 194.05,
    dtdChange: 0.0048,
    mtdChange: 0.0357,
    qtdChange: 0.9405,
    ytdChange: 0.9405
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-14",
    nav: 4085000,
    normalizedNav: 194.52,
    dtdChange: 0.0047,
    mtdChange: 0.0404,
    qtdChange: 0.9452,
    ytdChange: 0.9452
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-15",
    nav: 4095000,
    normalizedNav: 195.00,
    dtdChange: 0.0048,
    mtdChange: 0.0452,
    qtdChange: 0.9500,
    ytdChange: 0.9500
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-16",
    nav: 4105000,
    normalizedNav: 195.48,
    dtdChange: 0.0048,
    mtdChange: 0.0500,
    qtdChange: 0.9548,
    ytdChange: 0.9548
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-17",
    nav: 4115000,
    normalizedNav: 195.95,
    dtdChange: 0.0047,
    mtdChange: 0.0547,
    qtdChange: 0.9595,
    ytdChange: 0.9595
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-18",
    nav: 4125000,
    normalizedNav: 196.43,
    dtdChange: 0.0048,
    mtdChange: 0.0595,
    qtdChange: 0.9643,
    ytdChange: 0.9643
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-19",
    nav: 4135000,
    normalizedNav: 196.90,
    dtdChange: 0.0047,
    mtdChange: 0.0642,
    qtdChange: 0.9690,
    ytdChange: 0.9690
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-20",
    nav: 4145000,
    normalizedNav: 197.38,
    dtdChange: 0.0048,
    mtdChange: 0.0690,
    qtdChange: 0.9738,
    ytdChange: 0.9738
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-21",
    nav: 4155000,
    normalizedNav: 197.86,
    dtdChange: 0.0048,
    mtdChange: 0.0738,
    qtdChange: 0.9786,
    ytdChange: 0.9786
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-22",
    nav: 4165000,
    normalizedNav: 198.33,
    dtdChange: 0.0047,
    mtdChange: 0.0785,
    qtdChange: 0.9833,
    ytdChange: 0.9833
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-23",
    nav: 4175000,
    normalizedNav: 198.81,
    dtdChange: 0.0048,
    mtdChange: 0.0833,
    qtdChange: 0.9881,
    ytdChange: 0.9881
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-24",
    nav: 4185000,
    normalizedNav: 199.29,
    dtdChange: 0.0048,
    mtdChange: 0.0881,
    qtdChange: 0.9929,
    ytdChange: 0.9929
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-25",
    nav: 4195000,
    normalizedNav: 199.76,
    dtdChange: 0.0047,
    mtdChange: 0.0928,
    qtdChange: 0.9976,
    ytdChange: 0.9976
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-26",
    nav: 4205000,
    normalizedNav: 200.24,
    dtdChange: 0.0048,
    mtdChange: 0.0976,
    qtdChange: 1.0024,
    ytdChange: 1.0024
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-27",
    nav: 4215000,
    normalizedNav: 200.71,
    dtdChange: 0.0047,
    mtdChange: 0.1023,
    qtdChange: 1.0071,
    ytdChange: 1.0071
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-28",
    nav: 4225000,
    normalizedNav: 201.19,
    dtdChange: 0.0048,
    mtdChange: 0.1071,
    qtdChange: 1.0119,
    ytdChange: 1.0119
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-29",
    nav: 4235000,
    normalizedNav: 201.67,
    dtdChange: 0.0048,
    mtdChange: 0.1119,
    qtdChange: 1.0167,
    ytdChange: 1.0167
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-30",
    nav: 4245000,
    normalizedNav: 202.14,
    dtdChange: 0.0047,
    mtdChange: 0.1166,
    qtdChange: 1.0214,
    ytdChange: 1.0214
  },
  {
    portfolioId: 1,
    cobDate: "2025-10-31",
    nav: 4255000,
    normalizedNav: 202.62,
    dtdChange: 0.0048,
    mtdChange: 0.1214,
    qtdChange: 1.0262,
    ytdChange: 1.0262
  },
  
  // November 2025 - Continued rally
  {
    portfolioId: 1,
    cobDate: "2025-11-01",
    nav: 4270000,
    normalizedNav: 203.33,
    dtdChange: 0.0071,
    mtdChange: 0.0071,
    qtdChange: 1.0333,
    ytdChange: 1.0333
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-02",
    nav: 4285000,
    normalizedNav: 204.05,
    dtdChange: 0.0072,
    mtdChange: 0.0143,
    qtdChange: 1.0405,
    ytdChange: 1.0405
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-03",
    nav: 4300000,
    normalizedNav: 204.76,
    dtdChange: 0.0071,
    mtdChange: 0.0214,
    qtdChange: 1.0476,
    ytdChange: 1.0476
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-04",
    nav: 4315000,
    normalizedNav: 205.48,
    dtdChange: 0.0072,
    mtdChange: 0.0286,
    qtdChange: 1.0548,
    ytdChange: 1.0548
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-05",
    nav: 4330000,
    normalizedNav: 206.19,
    dtdChange: 0.0071,
    mtdChange: 0.0357,
    qtdChange: 1.0619,
    ytdChange: 1.0619
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-06",
    nav: 4345000,
    normalizedNav: 206.90,
    dtdChange: 0.0071,
    mtdChange: 0.0428,
    qtdChange: 1.0690,
    ytdChange: 1.0690
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-07",
    nav: 4360000,
    normalizedNav: 207.62,
    dtdChange: 0.0072,
    mtdChange: 0.0500,
    qtdChange: 1.0762,
    ytdChange: 1.0762
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-08",
    nav: 4375000,
    normalizedNav: 208.33,
    dtdChange: 0.0071,
    mtdChange: 0.0571,
    qtdChange: 1.0833,
    ytdChange: 1.0833
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-09",
    nav: 4390000,
    normalizedNav: 209.05,
    dtdChange: 0.0072,
    mtdChange: 0.0643,
    qtdChange: 1.0905,
    ytdChange: 1.0905
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-10",
    nav: 4405000,
    normalizedNav: 209.76,
    dtdChange: 0.0071,
    mtdChange: 0.0714,
    qtdChange: 1.0976,
    ytdChange: 1.0976
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-11",
    nav: 4420000,
    normalizedNav: 210.48,
    dtdChange: 0.0072,
    mtdChange: 0.0786,
    qtdChange: 1.1048,
    ytdChange: 1.1048
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-12",
    nav: 4435000,
    normalizedNav: 211.19,
    dtdChange: 0.0071,
    mtdChange: 0.0857,
    qtdChange: 1.1119,
    ytdChange: 1.1119
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-13",
    nav: 4450000,
    normalizedNav: 211.90,
    dtdChange: 0.0071,
    mtdChange: 0.0928,
    qtdChange: 1.1190,
    ytdChange: 1.1190
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-14",
    nav: 4465000,
    normalizedNav: 212.62,
    dtdChange: 0.0072,
    mtdChange: 0.1000,
    qtdChange: 1.1262,
    ytdChange: 1.1262
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-15",
    nav: 4480000,
    normalizedNav: 213.33,
    dtdChange: 0.0071,
    mtdChange: 0.1071,
    qtdChange: 1.1333,
    ytdChange: 1.1333
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-16",
    nav: 4495000,
    normalizedNav: 214.05,
    dtdChange: 0.0072,
    mtdChange: 0.1143,
    qtdChange: 1.1405,
    ytdChange: 1.1405
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-17",
    nav: 4510000,
    normalizedNav: 214.76,
    dtdChange: 0.0071,
    mtdChange: 0.1214,
    qtdChange: 1.1476,
    ytdChange: 1.1476
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-18",
    nav: 4525000,
    normalizedNav: 215.48,
    dtdChange: 0.0072,
    mtdChange: 0.1286,
    qtdChange: 1.1548,
    ytdChange: 1.1548
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-19",
    nav: 4540000,
    normalizedNav: 216.19,
    dtdChange: 0.0071,
    mtdChange: 0.1357,
    qtdChange: 1.1619,
    ytdChange: 1.1619
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-20",
    nav: 4555000,
    normalizedNav: 216.90,
    dtdChange: 0.0071,
    mtdChange: 0.1428,
    qtdChange: 1.1690,
    ytdChange: 1.1690
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-21",
    nav: 4570000,
    normalizedNav: 217.62,
    dtdChange: 0.0072,
    mtdChange: 0.1500,
    qtdChange: 1.1762,
    ytdChange: 1.1762
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-22",
    nav: 4585000,
    normalizedNav: 218.33,
    dtdChange: 0.0071,
    mtdChange: 0.1571,
    qtdChange: 1.1833,
    ytdChange: 1.1833
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-23",
    nav: 4600000,
    normalizedNav: 219.05,
    dtdChange: 0.0072,
    mtdChange: 0.1643,
    qtdChange: 1.1905,
    ytdChange: 1.1905
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-24",
    nav: 4615000,
    normalizedNav: 219.76,
    dtdChange: 0.0071,
    mtdChange: 0.1714,
    qtdChange: 1.1976,
    ytdChange: 1.1976
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-25",
    nav: 4630000,
    normalizedNav: 220.48,
    dtdChange: 0.0072,
    mtdChange: 0.1786,
    qtdChange: 1.2048,
    ytdChange: 1.2048
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-26",
    nav: 4645000,
    normalizedNav: 221.19,
    dtdChange: 0.0071,
    mtdChange: 0.1857,
    qtdChange: 1.2119,
    ytdChange: 1.2119
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-27",
    nav: 4660000,
    normalizedNav: 221.90,
    dtdChange: 0.0071,
    mtdChange: 0.1928,
    qtdChange: 1.2190,
    ytdChange: 1.2190
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-28",
    nav: 4675000,
    normalizedNav: 222.62,
    dtdChange: 0.0072,
    mtdChange: 0.2000,
    qtdChange: 1.2262,
    ytdChange: 1.2262
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-29",
    nav: 4690000,
    normalizedNav: 223.33,
    dtdChange: 0.0071,
    mtdChange: 0.2071,
    qtdChange: 1.2333,
    ytdChange: 1.2333
  },
  {
    portfolioId: 1,
    cobDate: "2025-11-30",
    nav: 4705000,
    normalizedNav: 224.05,
    dtdChange: 0.0072,
    mtdChange: 0.2143,
    qtdChange: 1.2405,
    ytdChange: 1.2405
  },
  
  // December 2025 - Year-end rally
  {
    portfolioId: 1,
    cobDate: "2025-12-01",
    nav: 4725000,
    normalizedNav: 225.00,
    dtdChange: 0.0095,
    mtdChange: 0.0095,
    qtdChange: 1.2500,
    ytdChange: 1.2500
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-02",
    nav: 4745000,
    normalizedNav: 225.95,
    dtdChange: 0.0095,
    mtdChange: 0.0190,
    qtdChange: 1.2595,
    ytdChange: 1.2595
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-03",
    nav: 4765000,
    normalizedNav: 226.90,
    dtdChange: 0.0095,
    mtdChange: 0.0285,
    qtdChange: 1.2690,
    ytdChange: 1.2690
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-04",
    nav: 4785000,
    normalizedNav: 227.86,
    dtdChange: 0.0096,
    mtdChange: 0.0381,
    qtdChange: 1.2786,
    ytdChange: 1.2786
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-05",
    nav: 4805000,
    normalizedNav: 228.81,
    dtdChange: 0.0095,
    mtdChange: 0.0476,
    qtdChange: 1.2881,
    ytdChange: 1.2881
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-06",
    nav: 4825000,
    normalizedNav: 229.76,
    dtdChange: 0.0095,
    mtdChange: 0.0571,
    qtdChange: 1.2976,
    ytdChange: 1.2976
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-07",
    nav: 4845000,
    normalizedNav: 230.71,
    dtdChange: 0.0095,
    mtdChange: 0.0666,
    qtdChange: 1.3071,
    ytdChange: 1.3071
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-08",
    nav: 4865000,
    normalizedNav: 231.67,
    dtdChange: 0.0096,
    mtdChange: 0.0762,
    qtdChange: 1.3167,
    ytdChange: 1.3167
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-09",
    nav: 4885000,
    normalizedNav: 232.62,
    dtdChange: 0.0095,
    mtdChange: 0.0857,
    qtdChange: 1.3262,
    ytdChange: 1.3262
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-10",
    nav: 4905000,
    normalizedNav: 233.57,
    dtdChange: 0.0095,
    mtdChange: 0.0952,
    qtdChange: 1.3357,
    ytdChange: 1.3357
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-11",
    nav: 4925000,
    normalizedNav: 234.52,
    dtdChange: 0.0095,
    mtdChange: 0.1047,
    qtdChange: 1.3452,
    ytdChange: 1.3452
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-12",
    nav: 4945000,
    normalizedNav: 235.48,
    dtdChange: 0.0096,
    mtdChange: 0.1143,
    qtdChange: 1.3548,
    ytdChange: 1.3548
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-13",
    nav: 4965000,
    normalizedNav: 236.43,
    dtdChange: 0.0095,
    mtdChange: 0.1238,
    qtdChange: 1.3643,
    ytdChange: 1.3643
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-14",
    nav: 4985000,
    normalizedNav: 237.38,
    dtdChange: 0.0095,
    mtdChange: 0.1333,
    qtdChange: 1.3738,
    ytdChange: 1.3738
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-15",
    nav: 5005000,
    normalizedNav: 238.33,
    dtdChange: 0.0095,
    mtdChange: 0.1428,
    qtdChange: 1.3833,
    ytdChange: 1.3833
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-16",
    nav: 5025000,
    normalizedNav: 239.29,
    dtdChange: 0.0096,
    mtdChange: 0.1524,
    qtdChange: 1.3929,
    ytdChange: 1.3929
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-17",
    nav: 5045000,
    normalizedNav: 240.24,
    dtdChange: 0.0095,
    mtdChange: 0.1619,
    qtdChange: 1.4024,
    ytdChange: 1.4024
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-18",
    nav: 5065000,
    normalizedNav: 241.19,
    dtdChange: 0.0095,
    mtdChange: 0.1714,
    qtdChange: 1.4119,
    ytdChange: 1.4119
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-19",
    nav: 5085000,
    normalizedNav: 242.14,
    dtdChange: 0.0095,
    mtdChange: 0.1809,
    qtdChange: 1.4214,
    ytdChange: 1.4214
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-20",
    nav: 5105000,
    normalizedNav: 243.10,
    dtdChange: 0.0096,
    mtdChange: 0.1905,
    qtdChange: 1.4310,
    ytdChange: 1.4310
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-21",
    nav: 5125000,
    normalizedNav: 244.05,
    dtdChange: 0.0095,
    mtdChange: 0.2000,
    qtdChange: 1.4405,
    ytdChange: 1.4405
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-22",
    nav: 5145000,
    normalizedNav: 245.00,
    dtdChange: 0.0095,
    mtdChange: 0.2095,
    qtdChange: 1.4500,
    ytdChange: 1.4500
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-23",
    nav: 5165000,
    normalizedNav: 245.95,
    dtdChange: 0.0095,
    mtdChange: 0.2190,
    qtdChange: 1.4595,
    ytdChange: 1.4595
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-24",
    nav: 5185000,
    normalizedNav: 246.90,
    dtdChange: 0.0095,
    mtdChange: 0.2285,
    qtdChange: 1.4690,
    ytdChange: 1.4690
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-25",
    nav: 5205000,
    normalizedNav: 247.86,
    dtdChange: 0.0096,
    mtdChange: 0.2381,
    qtdChange: 1.4786,
    ytdChange: 1.4786
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-26",
    nav: 5225000,
    normalizedNav: 248.81,
    dtdChange: 0.0095,
    mtdChange: 0.2476,
    qtdChange: 1.4881,
    ytdChange: 1.4881
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-27",
    nav: 5245000,
    normalizedNav: 249.76,
    dtdChange: 0.0095,
    mtdChange: 0.2571,
    qtdChange: 1.4976,
    ytdChange: 1.4976
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-28",
    nav: 5265000,
    normalizedNav: 250.71,
    dtdChange: 0.0095,
    mtdChange: 0.2666,
    qtdChange: 1.5071,
    ytdChange: 1.5071
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-29",
    nav: 5285000,
    normalizedNav: 251.67,
    dtdChange: 0.0096,
    mtdChange: 0.2762,
    qtdChange: 1.5167,
    ytdChange: 1.5167
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-30",
    nav: 5305000,
    normalizedNav: 252.62,
    dtdChange: 0.0095,
    mtdChange: 0.2857,
    qtdChange: 1.5262,
    ytdChange: 1.5262
  },
  {
    portfolioId: 1,
    cobDate: "2025-12-31",
    nav: 5325000,
    normalizedNav: 253.57,
    dtdChange: 0.0095,
    mtdChange: 0.2952,
    qtdChange: 1.5357,
    ytdChange: 1.5357
  }
];