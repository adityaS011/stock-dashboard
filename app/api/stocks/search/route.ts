import { NextResponse } from "next/server";
import { MOCK_QUOTES } from "@/lib/mocks/stocks.mock";

// GET /api/stocks/search?q=<query>
// Searches stocks by symbol or name (case-insensitive)
// Response: { results: StockSearchResult[] }
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").toLowerCase();

  if (!q) {
    return NextResponse.json({ data: { results: [] }, error: null });
  }

  const results = MOCK_QUOTES
    .filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(q) ||
        stock.name.toLowerCase().includes(q)
    )
    .map(({ symbol, name }) => ({ symbol, name }));

  return NextResponse.json({ data: { results }, error: null });
}
