"use client";

import { useEffect, useState } from "react";
import type { MarketIndex } from "@/types/stock";

interface UseMarketIndicesResult {
  indices: MarketIndex[];
  isLoading: boolean;
  error: string | null;
}

export function useMarketIndices(): UseMarketIndicesResult {
  const [indices, setIndices] = useState<MarketIndex[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/markets/indices")
      .then((r) => r.json())
      .then((res) => setIndices(res.data.indices))
      .catch(() => setError("Failed to load market indices"))
      .finally(() => setIsLoading(false));
  }, []);

  return { indices, isLoading, error };
}
