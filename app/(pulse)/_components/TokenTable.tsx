"use client";

import { useQuery } from "@tanstack/react-query";
import { getTokens } from "@/features/tokens/queries";
import { useAppSelector } from "@/lib/store";
import { useRealtimeMock } from "@/features/realtime/mockSocket";
import TableHeader from "./TableHeader";
import TokenRow from "./TokenRow";
import TableSkeleton from "./TableSkeleton";

export default function TokenTable() {
  const { activeTab, sort } = useAppSelector((s) => s.preferences);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["tokens", activeTab, sort],
    queryFn: () => getTokens(activeTab, sort),
    staleTime: 5_000,
    retry: 2
  });

  useRealtimeMock();

  if (isLoading) return <TableSkeleton rows={10} />;

  if (isError)
    return (
      <div className="card p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-red-400">Failed to load data.</p>
          <button
            className="rounded bg-accent px-3 py-1 text-sm"
            onClick={() => refetch()}
          >
            Retry
          </button>
        </div>
      </div>
    );

  return (
    <div className="rounded-xl border border-border bg-surface/60 overflow-hidden">
      <TableHeader />
      <div role="table" className="divide-y divide-border/60">
        {data!.map((t) => (
          <TokenRow key={t.id} token={t} />
        ))}
      </div>
    </div>
  );
}
