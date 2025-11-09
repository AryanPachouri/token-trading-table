// features/realtime/mockSocket.ts
// Lightweight mock "websocket" that jitters prices in the React Query cache.

import { QueryClient } from "@tanstack/react-query";
import type { Token } from "@/features/tokens/types";

type Options = {
  interval?: number; // ms
  drift?: number; // max ±% change per tick (0.03 = 3%)
};

/**
 * Starts a mock price feed that updates the ['tokens'] query every interval.
 * Returns a cleanup function to stop the feed.
 */
export function startMockPriceFeed(
  queryClient: QueryClient,
  { interval = 2000, drift = 0.03 }: Options = {}
) {
  const timer = setInterval(() => {
    queryClient.setQueryData<Token[] | undefined>(["tokens"], (prev: Token[] | undefined) => {
      if (!Array.isArray(prev)) return prev;

      const now = Date.now();

      return prev.map((t) => {
        const price = Number(t.price ?? 0);
        if (!Number.isFinite(price) || price <= 0) {
          return { ...t, updatedAt: now };
        }

        // Random ± drift
        const pct = (Math.random() - 0.5) * 2 * drift; // e.g., -0.03 .. +0.03
        const next = Math.max(0.00001, price * (1 + pct));
        const deltaPct = ((next - price) / price) * 100;

        return {
          ...t,
          price: Number(next.toFixed(5)),
          change24h: Number(((t.change24h ?? 0) + deltaPct * 0.2).toFixed(2)),
          updatedAt: now,
        };
      });
    });
  }, interval);

  const stop = () => clearInterval(timer);
  return stop;
}
