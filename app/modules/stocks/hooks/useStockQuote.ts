import type { StockQuote } from "@/types/stock";

export function useStockQuote(symbol: string): { quote: StockQuote | null; isLoading: boolean } {
  return { quote: null, isLoading: false };
}
