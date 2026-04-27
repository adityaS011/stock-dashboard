const WS_URL = `wss://ws.finnhub.io?token=${process.env.NEXT_PUBLIC_FINNHUB_WS_KEY}`;

const RECONNECT_BASE_MS = 1000;
const RECONNECT_MAX_MS = 30000;
const RECONNECT_MULTIPLIER = 2;

export type TradeHandler = (price: number, symbol: string) => void;

// ─── Module-level state (the module itself is the singleton) ──────────────────

let socket: WebSocket | null = null;
let reconnectDelay = RECONNECT_BASE_MS;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let manualClose = false;

const handlers: Map<string, Set<TradeHandler>> = new Map();

// ─── Private helpers ──────────────────────────────────────────────────────────

const sendSubscribe = (symbol: string): void => {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: "subscribe", symbol }));
  }
};

const sendUnsubscribe = (symbol: string): void => {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify({ type: "unsubscribe", symbol }));
  }
};

const scheduleReconnect = (): void => {
  reconnectTimer = setTimeout(() => {
    reconnectDelay = Math.min(reconnectDelay * RECONNECT_MULTIPLIER, RECONNECT_MAX_MS);
    connect();
  }, reconnectDelay);
};

// ─── Public API ───────────────────────────────────────────────────────────────

export const connect = (): void => {
  if (socket?.readyState === WebSocket.OPEN) return;

  manualClose = false;
  socket = new WebSocket(WS_URL);

  socket.onopen = () => {
    reconnectDelay = RECONNECT_BASE_MS;
    handlers.forEach((_, symbol) => sendSubscribe(symbol));
  };

  socket.onmessage = (event) => {
    const msg = JSON.parse(event.data as string);
    if (msg.type !== "trade" || !msg.data) return;

    for (const trade of msg.data) {
      handlers.get(trade.s)?.forEach((handler) => handler(trade.p, trade.s));
    }
  };

  socket.onclose = () => {
    if (!manualClose) scheduleReconnect();
  };

  socket.onerror = () => {
    socket?.close();
  };
};

export const disconnect = (): void => {
  manualClose = true;
  if (reconnectTimer) clearTimeout(reconnectTimer);
  socket?.close();
  socket = null;
};

export const subscribe = (symbol: string, handler: TradeHandler): void => {
  if (!handlers.has(symbol)) {
    handlers.set(symbol, new Set());
    sendSubscribe(symbol);
  }
  handlers.get(symbol)!.add(handler);
};

export const unsubscribe = (symbol: string, handler: TradeHandler): void => {
  const set = handlers.get(symbol);
  if (!set) return;

  set.delete(handler);

  if (set.size === 0) {
    handlers.delete(symbol);
    sendUnsubscribe(symbol);
  }
};

export const isConnected = (): boolean => socket?.readyState === WebSocket.OPEN;
