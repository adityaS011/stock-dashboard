"use client";

import { useEffect, useState } from "react";
import type { StockQuote, WatchlistItem } from "@/types/stock";

interface UseWatchlistPreviewResult {
  quotes: StockQuote[];
  isLoading: boolean;
  error: string | null;
}

export function useWatchlistPreview(): UseWatchlistPreviewResult {
  const [quotes, setQuotes] = useState<StockQuote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/watchlist")
      .then((r) => r.json())
      .then(async (res) => {
        const items: WatchlistItem[] = res.data.items;
        const enriched = await Promise.all(
          items.map((item) =>
            fetch(`/api/stocks/quote/${item.symbol}`)
              .then((r) => r.json())
              .then((r) => r.data)
          )
        );
        setQuotes(enriched);
      })
      .catch(() => setError("Failed to load watchlist"))
      .finally(() => setIsLoading(false));
  }, []);

  return { quotes, isLoading, error };
}
