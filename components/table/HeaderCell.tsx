"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SortButton } from "./SortButton";
import type { SortKey } from "@/features/preferences/types";

export function HeaderCell({
  children,
  sortable = false,
  sortKey,
  align = "left",
  className
}: {
  children: ReactNode;
  sortable?: boolean;
  sortKey?: SortKey;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  const base = cn(
    "text-xs font-medium text-text-muted",
    align === "right" && "text-right",
    align === "center" && "text-center",
    className
  );

  if (!sortable) return <div className={base}>{children}</div>;

  return (
    <div className={base}>
      <div className={cn("inline-flex items-center gap-1", align === "right" && "float-right")}>
        <span>{children}</span>
        {sortKey && <SortButton sortKey={sortKey} />}
      </div>
    </div>
  );
}
