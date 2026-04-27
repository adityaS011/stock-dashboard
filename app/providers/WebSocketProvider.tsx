"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import * as ws from "@/lib/websocket";
import type { TradeHandler } from "@/lib/websocket";

interface WebSocketContextValue {
  isConnected: boolean;
  subscribe: (symbol: string, handler: TradeHandler) => void;
  unsubscribe: (symbol: string, handler: TradeHandler) => void;
}

const WebSocketContext = createContext<WebSocketContextValue | null>(null);

export const WebSocketProvider = ({ children }: { children: ReactNode }) => {
  const [isConnected, setIsConnected] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    ws.connect();

    pollRef.current = setInterval(() => setIsConnected(ws.isConnected()), 1000);

    return () => {
      ws.disconnect();
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  return (
    <WebSocketContext.Provider value={{ isConnected, subscribe: ws.subscribe, unsubscribe: ws.unsubscribe }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export const useWebSocket = (): WebSocketContextValue => {
  const ctx = useContext(WebSocketContext);
  if (!ctx) throw new Error("useWebSocket must be used within WebSocketProvider");
  return ctx;
};
