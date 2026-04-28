import { NextResponse } from "next/server";
import { watchlistStore } from "@/lib/mocks/watchlist.mock";

// DELETE /api/watchlist/:symbol
// Response: { data: { success: boolean }, error: null }
export const DELETE = async (
  _request: Request,
  { params }: { params: Promise<{ symbol: string }> }
) => {
  const { symbol: raw } = await params;
  const symbol = raw.toUpperCase();
  const index = watchlistStore.findIndex((item) => item.symbol === symbol);

  if (index === -1) {
    return NextResponse.json({ error: "Symbol not in watchlist" }, { status: 404 });
  }

  watchlistStore.splice(index, 1);

  return NextResponse.json({ data: { success: true }, error: null });
};
