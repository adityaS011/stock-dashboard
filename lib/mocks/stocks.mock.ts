export const MOCK_QUOTES = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 178.25,
    change: 2.35,
    changePercent: 1.33,
    volume: 54234123,
    marketCap: 2800000000000,
    high: 179.5,
    low: 176.8,
    open: 177.0,
    previousClose: 175.9,
    timestamp: Date.now(),
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: 141.8,
    change: -0.92,
    changePercent: -0.64,
    volume: 21034567,
    marketCap: 1780000000000,
    high: 143.1,
    low: 140.5,
    open: 142.3,
    previousClose: 142.72,
    timestamp: Date.now(),
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    price: 415.32,
    change: 5.12,
    changePercent: 1.25,
    volume: 18923456,
    marketCap: 3090000000000,
    high: 416.8,
    low: 412.5,
    open: 413.0,
    previousClose: 410.2,
    timestamp: Date.now(),
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc.",
    price: 172.63,
    change: -3.45,
    changePercent: -1.96,
    volume: 89123456,
    marketCap: 550000000000,
    high: 176.5,
    low: 171.2,
    open: 175.8,
    previousClose: 176.08,
    timestamp: Date.now(),
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    price: 185.07,
    change: 1.87,
    changePercent: 1.02,
    volume: 32456789,
    marketCap: 1930000000000,
    high: 186.2,
    low: 183.5,
    open: 183.8,
    previousClose: 183.2,
    timestamp: Date.now(),
  },
];

// Generate fake candle data for a symbol over N days
export function generateMockHistory(symbol: string, days: number) {
  const candles = [];
  const basePrice = MOCK_QUOTES.find((q) => q.symbol === symbol)?.price ?? 100;
  const now = Date.now();
  const oneDayMs = 24 * 60 * 60 * 1000;

  for (let i = days; i >= 0; i--) {
    const noise = (Math.random() - 0.5) * 5;
    const open = basePrice + noise;
    const close = open + (Math.random() - 0.5) * 3;
    const high = Math.max(open, close) + Math.random() * 2;
    const low = Math.min(open, close) - Math.random() * 2;

    candles.push({
      timestamp: now - i * oneDayMs,
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 10000000,
    });
  }

  return candles;
}

export const PERIOD_DAYS: Record<string, number> = {
  "1d": 1,
  "1w": 7,
  "1m": 30,
  "1y": 365,
};
