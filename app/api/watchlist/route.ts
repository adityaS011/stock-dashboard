import { NextResponse } from "next/server";
import { watchlistStore } from "@/lib/mocks/watchlist.mock";
import { MOCK_QUOTES } from "@/lib/mocks/stocks.mock";

// GET /api/watchlist
// Returns all items in the user's watchlist
// Response: { items: WatchlistItem[] }
export async function GET() {
  return NextResponse.json({ data: { items: watchlistStore }, error: null });
}

// POST /api/watchlist
// Adds a stock to the watchlist
// Body: { symbol: string }
// Response: WatchlistItem
export async function POST(request: Request) {
  const body = await request.json();
  const symbol = (body.symbol as string)?.toUpperCase();

  if (!symbol) {
    return NextResponse.json({ error: "symbol is required" }, { status: 400 });
  }

  const stock = MOCK_QUOTES.find((q) => q.symbol === symbol);
  if (!stock) {
    return NextResponse.json({ error: "Symbol not found" }, { status: 404 });
  }

  const alreadyExists = watchlistStore.some((item) => item.symbol === symbol);
  if (alreadyExists) {
    return NextResponse.json({ error: "Already in watchlist" }, { status: 409 });
  }

  const newItem = { symbol, name: stock.name, addedAt: Date.now() };
  watchlistStore.push(newItem);

  return NextResponse.json({ data: newItem, error: null }, { status: 201 });
}
