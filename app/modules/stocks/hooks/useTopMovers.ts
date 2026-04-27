"use client";

import { useEffect, useState } from "react";
import type { StockQuote } from "@/types/stock";

const SYMBOLS = ["AAPL", "GOOGL", "MSFT", "TSLA", "AMZN"];

interface UseTopMoversResult {
  gainers: StockQuote[];
  losers: StockQuote[];
  isLoading: boolean;
  error: string | null;
}

export function useTopMovers(): UseTopMoversResult {
  const [quotes, setQuotes] = useState<StockQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all(
      SYMBOLS.map((sym) =>
        fetch(`/api/stocks/quote/${sym}`).then((r) => r.json()).then((res) => res.data)
      )
    )
      .then(setQuotes)
      .catch(() => setError("Failed to load movers"))
      .finally(() => setIsLoading(false));
  }, []);

  const sorted = [...quotes].sort((a, b) => b.changePercent - a.changePercent);

  return {
    gainers: sorted.slice(0, 3),
    losers: sorted.slice(-3).reverse(),
    isLoading,
    error,
  };
}
