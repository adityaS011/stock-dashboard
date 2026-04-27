import { NextResponse } from "next/server";
import { generateMockHistory, MOCK_QUOTES, PERIOD_DAYS } from "@/lib/mocks/stocks.mock";

// GET /api/stocks/history/:symbol?period=1d|1w|1m|1y
// Returns OHLCV candles for the given period
// Response: { symbol, period, candles: StockCandle[] }
export async function GET(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  const symbol = params.symbol.toUpperCase();
  const { searchParams } = new URL(request.url);
  const period = searchParams.get("period") ?? "1m";

  const exists = MOCK_QUOTES.some((q) => q.symbol === symbol);
  if (!exists) {
    return NextResponse.json({ error: "Symbol not found" }, { status: 404 });
  }

  const days = PERIOD_DAYS[period] ?? PERIOD_DAYS["1m"];
  const candles = generateMockHistory(symbol, days);

  return NextResponse.json({ data: { symbol, period, candles }, error: null });
}
