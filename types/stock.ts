// Matches GET /api/stocks/quote/:symbol → data
export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  timestamp: number;
}

// Matches one entry in GET /api/stocks/history/:symbol → data.candles
export interface StockCandle {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// Matches GET /api/stocks/history/:symbol → data
export interface StockHistory {
  symbol: string;
  period: string;
  candles: StockCandle[];
}

// Matches one entry in GET /api/stocks/search → data.results
export interface StockSearchResult {
  symbol: string;
  name: string;
}

// Matches one entry in GET /api/watchlist → data.items
export interface WatchlistItem {
  symbol: string;
  name: string;
  addedAt: number;
}

// Matches one entry in GET /api/portfolio → data.holdings
export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  averageCost: number;
  currentPrice: number;
  value: number;
  gainLoss: number;
  gainLossPercent: number;
}

// Matches GET /api/portfolio/summary → data
export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  dayChange: number;
  dayChangePercent: number;
}

// Matches GET /api/markets/indices → data.indices
export interface MarketIndex {
  name: string;
  symbol: string;
  value: number;
  change: number;
  changePercent: number;
}

export type Period = "1d" | "1w" | "1m" | "1y";
