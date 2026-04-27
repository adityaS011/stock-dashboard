export const MOCK_WATCHLIST = [
  { symbol: "AAPL", name: "Apple Inc.", addedAt: Date.now() - 7 * 24 * 60 * 60 * 1000 },
  { symbol: "MSFT", name: "Microsoft Corporation", addedAt: Date.now() - 3 * 24 * 60 * 60 * 1000 },
  { symbol: "TSLA", name: "Tesla Inc.", addedAt: Date.now() - 1 * 24 * 60 * 60 * 1000 },
];

// In-memory store so POST/DELETE actually work during the session
export const watchlistStore = [...MOCK_WATCHLIST];
