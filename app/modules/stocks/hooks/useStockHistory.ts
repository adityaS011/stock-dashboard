import type { StockCandle } from "@/types/stock";

export function useStockHistory(symbol: string): { history: StockCandle[]; isLoading: boolean } {
  return { history: [], isLoading: false };
}
