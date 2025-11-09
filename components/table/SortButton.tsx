"use client";

import { useAppDispatch, useAppSelector } from "@/lib/store";
import { setSort } from "@/features/preferences/slice";
import { ArrowDownUp, ArrowDown, ArrowUp } from "lucide-react";

type SortKey = "price" | "change24h" | "volume24h" | "liquidity" | "marketCap" | "updatedAt";

export function SortButton({ sortKey }: { sortKey: SortKey }) {
  const sort = useAppSelector((s) => s.preferences.sort);
  const dispatch = useAppDispatch();

  const isActive = sort.key === sortKey;
  const dir = isActive ? sort.dir : undefined;

  const icon = !isActive ? (
    <ArrowDownUp className="size-3.5" />
  ) : dir === "asc" ? (
    <ArrowUp className="size-3.5" />
  ) : (
    <ArrowDown className="size-3.5" />
  );

  return (
    <button
      className="p-1 rounded hover:bg-[rgba(255,255,255,0.06)]"
      onClick={() => dispatch(setSort({ key: sortKey }))}
      aria-label={`Sort by ${sortKey}`}
    >
      {icon}
    </button>
  );
}
