import { NextResponse } from "next/server";
import { getQuote } from "@/lib/finnhub";

// GET /api/stocks/quote/:symbol
// Returns the current quote for a stock symbol
// Response: { data: StockQuote, error: null }
export async function GET(
  _request: Request,
  { params }: { params: { symbol: string } }
) {
  const symbol = params.symbol.toUpperCase();

  try {
    const quote = await getQuote(symbol);
    return NextResponse.json({ data: quote, error: null });
  } catch (err) {
    return NextResponse.json({ data: null, error: "Failed to fetch quote" }, { status: 502 });
  }
}
