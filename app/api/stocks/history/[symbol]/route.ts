import { NextResponse } from "next/server";
import { getCandles } from "@/lib/finnhub";

const PERIOD_SECONDS: Record<string, { from: () => number; resolution: string }> = {
  "1d": { resolution: "5",  from: () => Math.floor(Date.now() / 1000) - 86400 },
  "1w": { resolution: "60", from: () => Math.floor(Date.now() / 1000) - 7 * 86400 },
  "1m": { resolution: "D",  from: () => Math.floor(Date.now() / 1000) - 30 * 86400 },
  "1y": { resolution: "W",  from: () => Math.floor(Date.now() / 1000) - 365 * 86400 },
};

// GET /api/stocks/history/:symbol?period=1d|1w|1m|1y
// Returns OHLCV candles for the given period
// Response: { data: { symbol, period, candles: StockCandle[] }, error: null }
export async function GET(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  const symbol = params.symbol.toUpperCase();
  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") ?? "1m";
  const config = PERIOD_SECONDS[period] ?? PERIOD_SECONDS["1m"];
  const to = Math.floor(Date.now() / 1000);

  try {
    const candles = await getCandles(symbol, config.from(), to, config.resolution);
    return NextResponse.json({ data: { symbol, period, candles }, error: null });
  } catch (err) {
    return NextResponse.json({ data: null, error: "Failed to fetch history" }, { status: 502 });
  }
}
