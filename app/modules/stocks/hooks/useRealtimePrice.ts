"use client";

import { useEffect, useRef, useState } from "react";
import { useWebSocket } from "@/app/providers/WebSocketProvider";
import type { TradeHandler } from "@/lib/websocket";

export type FlashDirection = "up" | "down" | null;

interface UseRealtimePriceResult {
  price: number | null;
  flash: FlashDirection;
  isLive: boolean;
}

export const useRealtimePrice = (symbol: string, initialPrice?: number): UseRealtimePriceResult => {
  const { subscribe, unsubscribe, isConnected } = useWebSocket();
  const [price, setPrice] = useState<number | null>(initialPrice ?? null);
  const [flash, setFlash] = useState<FlashDirection>(null);
  const prevPriceRef = useRef<number | null>(initialPrice ?? null);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler: TradeHandler = (newPrice) => {
      const prev = prevPriceRef.current;

      if (prev !== null) {
        const direction: FlashDirection = newPrice > prev ? "up" : newPrice < prev ? "down" : null;
        setFlash(direction);

        if (flashTimer.current) clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => setFlash(null), 800);
      }

      prevPriceRef.current = newPrice;
      setPrice(newPrice);
    };

    subscribe(symbol, handler);

    return () => {
      unsubscribe(symbol, handler);
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, [symbol]);

  return { price, flash, isLive: isConnected };
};
