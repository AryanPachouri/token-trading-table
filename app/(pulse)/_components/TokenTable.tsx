// app/(pulse)/_components/TokenTable.tsx
"use client";

import { useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAppSelector } from "@/lib/store";
import { useTokens } from "@/features/tokens/queries";
import { startMockPriceFeed } from "@/features/realtime/mockSocket";

import TokenRow from "./TokenRow";
import TableHeader from "./TableHeader";
import TableSkeleton from "./TableSkeleton";

export default function TokenTable() {
  const queryClient = useQueryClient();

  // UI prefs (activeTab, sort)
  const { activeTab, sort } = useAppSelector((s: any) => s.preferences);

  const { data, isLoading, isError, refetch } = useTokens(activeTab, sort);

  // Start virtual price feed on mount
  useEffect(() => {
    const stop = startMockPriceFeed(queryClient, { interval: 2000, drift: 0.03 });
    return () => stop();
  }, [queryClient]);

  const rows = useMemo(() => data ?? [], [data]);

  if (isLoading) return <TableSkeleton rows={8} />;

  if (isError) {
    return (
      <div className="rounded-xl border border-border/50 bg-surface/40 p-6 text-center">
        <p className="mb-3">Something went wrong while loading tokens.</p>
        <button
          onClick={() => refetch()}
          className="rounded-md bg-primary/20 px-3 py-1.5 text-primary hover:bg-primary/30"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-surface/40">
      <TableHeader />
      <div className="divide-y divide-border/40">
        {rows.map((t: any) => (
          <TokenRow key={t.id} token={t} />
        ))}
      </div>
    </div>
  );
}
