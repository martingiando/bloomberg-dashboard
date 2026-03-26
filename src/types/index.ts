// --- Domain Models ---

export interface Portfolio {
  portfolioId: number;
  portfolioName: string;
  portfolioDesc: string;
  riskProfileId: number;
  userId: number;
  isActive: boolean;
  isReal: boolean;
  isAggregated: boolean;
  currency: string;
  cash: number;
  realizedPnl: number;
  updateDate: string;
}

export interface Holding {
  recordId: number;
  portfolioId: number;
  portfolioName: string;
  productId: number;
  productName: string;
  currency: string;
  assetClass: "Equity" | "Fixed Income" | "Cash";
  region: string;
  subRegion: string;
  sector: string;
  subSector: string;
  productType: string;
  exchangeName: string | null;
  contract: number;
  position: number;
  weight: number;
  averagePrice: number;
  lastPrice: number;
  lastCob: string;
}

export interface NewsItem {
  id: number;
  portfolioId: number;
  headline: string;
  source: string;
  timestamp: string;
  sentiment: "positive" | "negative" | "neutral";
}

export interface PerformanceEntry {
  portfolioId: number;
  cobDate: string;
  nav: number;
  normalizedNav: number;
  dtdChange: number;
  mtdChange: number;
  qtdChange: number;
  ytdChange: number;
}

// --- Derived / Computed Types ---

export interface PortfolioSummary {
  portfolioId: number;
  portfolioName: string;
  currency: string;
  nav: number;
  dtdChange: number;
  ytdChange: number;
  hasPerformanceData: boolean;
}

export interface AllocationSlice {
  assetClass: string;
  weight: number;
  color: string;
}

// --- Layout / Store Types ---

export type WidgetId = "summary" | "allocation" | "news" | "holdings";

export interface WidgetLayout {
  i: WidgetId;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  minH?: number;
}

export type Breakpoint = "lg" | "md" | "sm";

export type ResponsiveLayouts = Record<Breakpoint, WidgetLayout[]>;

export interface DashboardState {
  selectedPortfolioId: number;
  layouts: ResponsiveLayouts;
  tornOutWidgets: WidgetId[];
  setSelectedPortfolioId: (id: number) => void;
  setLayouts: (breakpoint: Breakpoint, layouts: WidgetLayout[]) => void;
  tearOut: (widgetId: WidgetId) => void;
  tearIn: (widgetId: WidgetId) => void;
}
