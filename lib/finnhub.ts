const BASE_URL = "https://finnhub.io/api/v1";
const apiKey = process.env.FINNHUB_API_KEY!;

// ─── Finnhub response shapes ─────────────────────────────────────────────────

interface FinnhubQuoteResponse {
  c: number;   // current price
  d: number;   // change
  dp: number;  // change percent
  h: number;   // high
  l: number;   // low
  o: number;   // open
  pc: number;  // previous close
  t: number;   // timestamp
}

interface FinnhubCandleResponse {
  c: number[];  // close prices
  h: number[];  // high prices
  l: number[];  // low prices
  o: number[];  // open prices
  t: number[];  // timestamps
  v: number[];  // volumes
  s: string;    // status: "ok" | "no_data"
}

interface FinnhubSearchResponse {
  count: number;
  result: { description: string; displaySymbol: string; symbol: string; type: string }[];
}

interface FinnhubProfileResponse {
  name: string;
  ticker: string;
  marketCapitalization: number;
}

// ─── Fetcher ─────────────────────────────────────────────────────────────────

async function get<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set("token", apiKey);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), { next: { revalidate: 30 } });

  if (!res.ok) throw new Error(`Finnhub error: ${res.status} ${res.statusText}`);

  return res.json() as Promise<T>;
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getQuote(symbol: string) {
  const [quote, profile] = await Promise.all([
    get<FinnhubQuoteResponse>("/quote", { symbol }),
    get<FinnhubProfileResponse>("/stock/profile2", { symbol }),
  ]);

  return {
    symbol,
    name: profile.name ?? symbol,
    price: quote.c ?? 0,
    change: quote.d ?? 0,
    changePercent: quote.dp ?? 0,
    high: quote.h ?? 0,
    low: quote.l ?? 0,
    open: quote.o ?? 0,
    previousClose: quote.pc ?? 0,
    volume: 0,
    marketCap: (profile.marketCapitalization ?? 0) * 1_000_000,
    timestamp: (quote.t ?? 0) * 1000,
  };
}

// Indices don't support profile2 — quote only
export async function getIndexQuote(symbol: string, name: string) {
  const quote = await get<FinnhubQuoteResponse>("/quote", { symbol });

  return {
    symbol,
    name,
    value: quote.c ?? 0,
    change: quote.d ?? 0,
    changePercent: quote.dp ?? 0,
  };
}

export async function getCandles(symbol: string, from: number, to: number, resolution = "D") {
  const data = await get<FinnhubCandleResponse>("/stock/candle", {
    symbol,
    resolution,
    from: String(from),
    to: String(to),
  });

  if (data.s !== "ok") return [];

  return data.t.map((timestamp, i) => ({
    timestamp: timestamp * 1000,
    open: data.o[i],
    high: data.h[i],
    low: data.l[i],
    close: data.c[i],
    volume: data.v[i],
  }));
}

export async function searchSymbols(query: string) {
  const data = await get<FinnhubSearchResponse>("/search", { q: query });

  return data.result
    .filter((r) => r.type === "Common Stock")
    .slice(0, 10)
    .map((r) => ({ symbol: r.displaySymbol, name: r.description }));
}
