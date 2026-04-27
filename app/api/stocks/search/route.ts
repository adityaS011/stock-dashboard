import { NextResponse } from "next/server";
import { searchSymbols } from "@/lib/finnhub";

// GET /api/stocks/search?q=<query>
// Searches stocks by symbol or name
// Response: { data: { results: StockSearchResult[] }, error: null }
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";

  if (!q.trim()) {
    return NextResponse.json({ data: { results: [] }, error: null });
  }

  try {
    const results = await searchSymbols(q);
    return NextResponse.json({ data: { results }, error: null });
  } catch (err) {
    return NextResponse.json({ data: null, error: "Failed to search symbols" }, { status: 502 });
  }
}
