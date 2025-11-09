// features/tokens/queries.ts
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Token } from "./types";
import type { SortState } from "../preferences/types";

/** Fetch tokens from our Next.js API route */
async function fetchTokens(): Promise<Token[]> {
  const res = await fetch("/api/tokens", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch tokens");
  return (await res.json()) as Token[];
}

/**
 * useTokens
 * - Keeps the cache key as ["tokens"] (so realtime mock can update it)
 * - Applies client-side filter/sort based on tab + sort state
 */
export function useTokens(tab: string, sort: SortState) {
  const q = useQuery({
    queryKey: ["tokens"],
    queryFn: fetchTokens,
    staleTime: 1000,
  });

  const data = useMemo(() => {
    if (!q.data) return q.data;

    // optional filter by tab if your Token has a "tab" field; else ignore tab
    let rows = [...q.data];

    // sort based on UI sort state
    if (sort?.key) {
      const dir = sort.dir === "asc" ? 1 : -1;
      rows.sort((a: any, b: any) => {
        const av = Number(a?.[sort.key] ?? 0);
        const bv = Number(b?.[sort.key] ?? 0);
        return av === bv ? 0 : av < bv ? -1 * dir : 1 * dir;
      });
    }

    return rows;
  }, [q.data, tab, sort]);

  return { ...q, data };
}
