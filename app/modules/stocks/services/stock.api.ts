import type { StockQuote, StockCandle } from "@/types/stock";

export async function fetchStockQuote(symbol: string): Promise<StockQuote> {
  throw new Error("Not implemented");
}

export async function fetchStockHistory(symbol: string): Promise<StockCandle[]> {
  throw new Error("Not implemented");
}
