import { NextResponse } from "next/server";
import { MOCK_QUOTES } from "@/lib/mocks/stocks.mock";

// GET /api/stocks/quote/:symbol
// Returns the current quote for a stock symbol
// Response: StockQuote
export async function GET(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  const symbol = params.symbol.toUpperCase();
  const quote = MOCK_QUOTES.find((q) => q.symbol === symbol);

  if (!quote) {
    return NextResponse.json({ error: "Symbol not found" }, { status: 404 });
  }

  return NextResponse.json({ data: quote, error: null });
}
