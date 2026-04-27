import { NextResponse } from "next/server";
import { getIndexQuote } from "@/lib/finnhub";

// ETF proxies — Finnhub free tier doesn't support ^GSPC style index symbols
// SPY ≈ S&P 500 | QQQ ≈ NASDAQ | DIA ≈ DOW | UVXY ≈ VIX proxy
const INDICES = [
  { symbol: "SPY",  name: "S&P 500" },
  { symbol: "QQQ",  name: "NASDAQ" },
  { symbol: "DIA",  name: "DOW JONES" },
  { symbol: "UVXY", name: "VIX" },
];

// GET /api/markets/indices
// Response: { data: { indices: MarketIndex[] }, error: null }
export async function GET() {
  try {
    const indices = await Promise.all(
      INDICES.map(({ symbol, name }) => getIndexQuote(symbol, name))
    );

    return NextResponse.json({ data: { indices }, error: null });
  } catch (err) {
    return NextResponse.json({ data: null, error: "Failed to fetch indices" }, { status: 502 });
  }
}
