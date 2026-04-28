import { NextResponse } from "next/server";
import { getQuote } from "@/lib/finnhub";

// GET /api/stocks/quote/:symbol
// Response: { data: StockQuote, error: null }
export const GET = async (
  _request: Request,
  { params }: { params: Promise<{ symbol: string }> }
) => {
  const { symbol: raw } = await params;
  const symbol = raw.toUpperCase();

  try {
    const quote = await getQuote(symbol);
    return NextResponse.json({ data: quote, error: null });
  } catch {
    return NextResponse.json({ data: null, error: "Failed to fetch quote" }, { status: 502 });
  }
};
