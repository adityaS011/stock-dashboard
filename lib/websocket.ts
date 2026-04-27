export type WebSocketMessage = {
  type: string;
  symbol: string;
  data: unknown;
};

export type MessageHandler = (message: WebSocketMessage) => void;

class WebSocketClient {
  private socket: WebSocket | null = null;
  private handlers: Map<string, Set<MessageHandler>> = new Map();

  connect(url: string): void {
    // TODO: open connection, wire up onmessage/onclose/onerror
  }

  disconnect(): void {
    // TODO: close connection cleanly
  }

  subscribe(symbol: string, handler: MessageHandler): void {
    // TODO: register handler for symbol
  }

  unsubscribe(symbol: string, handler: MessageHandler): void {
    // TODO: remove handler for symbol
  }
}

// Singleton instance
export const wsClient = new WebSocketClient();
