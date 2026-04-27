"use client";

import { useEffect, useState } from "react";
import type { PortfolioSummary } from "@/types/stock";

interface UsePortfolioSummaryResult {
  summary: PortfolioSummary | null;
  isLoading: boolean;
  error: string | null;
}

export function usePortfolioSummary(): UsePortfolioSummaryResult {
  const [summary, setSummary] = useState<PortfolioSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/portfolio/summary")
      .then((r) => r.json())
      .then((res) => setSummary(res.data))
      .catch(() => setError("Failed to load portfolio summary"))
      .finally(() => setIsLoading(false));
  }, []);

  return { summary, isLoading, error };
}
