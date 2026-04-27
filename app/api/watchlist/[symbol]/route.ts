import { NextResponse } from "next/server";
import { watchlistStore } from "@/lib/mocks/watchlist.mock";

// DELETE /api/watchlist/:symbol
// Removes a stock from the watchlist
// Response: { success: boolean }
export async function DELETE(
  request: Request,
  { params }: { params: { symbol: string } }
) {
  const symbol = params.symbol.toUpperCase();
  const index = watchlistStore.findIndex((item) => item.symbol === symbol);

  if (index === -1) {
    return NextResponse.json({ error: "Symbol not in watchlist" }, { status: 404 });
  }

  watchlistStore.splice(index, 1);

  return NextResponse.json({ data: { success: true }, error: null });
}
