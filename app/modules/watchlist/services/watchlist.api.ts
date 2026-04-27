import type { WatchlistItem } from "@/types/stock";

export async function fetchWatchlist(): Promise<WatchlistItem[]> {
  throw new Error("Not implemented");
}

export async function addToWatchlist(symbol: string): Promise<WatchlistItem> {
  throw new Error("Not implemented");
}

export async function removeFromWatchlist(symbol: string): Promise<void> {
  throw new Error("Not implemented");
}
