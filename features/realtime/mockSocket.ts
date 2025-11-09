"use client";

import { useEffect } from "react";
import { DeltaEvent } from "./types";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { makeRng, jitter } from "./rng";
import type { Token } from "@/features/tokens/types";

// A tiny in-memory "socket" that mutates cached tokens in-place every 2s.
function tick(client: QueryClient) {
  const keys = [
    ["tokens", "new"],
    ["tokens", "final"],
    ["tokens", "migrated"]
  ];
  const rng = makeRng("seed-1");

  keys.forEach((key) => {
    const tokens = client.getQueryData<Token[]>(key);
    if (!tokens || tokens.length === 0) return;

    // pick 2 random rows to update
    for (let i = 0; i < 2; i++) {
      const idx = Math.floor(rng() * tokens.length);
      const t = tokens[idx];
      if (!t) continue; // <- add this guard
      const newPrice = jitter(rng, t.price, 0.01);
      const chg = ((newPrice - t.price) / t.price) * 100;
      const ev: DeltaEvent = {
        id: t.id,
        price: newPrice,
        change24h: t.change24h + chg * 0.2,
        volume24h: t.volume24h * (1 + (rng() - 0.5) * 0.02),
        updatedAt: Date.now()
      };
      // mutate cached array immutably
      const next = tokens.map((row) => (row.id === ev.id ? { ...row, ...ev } : row));
      client.setQueryData<Token[]>(key, next);
    }
  });
}

export function useRealtimeMock() {
  const client = useQueryClient();
  useEffect(() => {
    const id = setInterval(() => tick(client), 2000);
    return () => clearInterval(id);
  }, [client]);
}

