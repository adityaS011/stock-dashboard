import type { WatchlistItem } from "@/types/stock";

export function useWatchlist(): { items: WatchlistItem[]; isLoading: boolean } {
  return { items: [], isLoading: false };
}
