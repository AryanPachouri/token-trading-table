"use client";

import { HeaderCell } from "@/components/table/HeaderCell";

/**
 * Responsive grid:
 * - mobile: 4 columns [Token, Price, 24h%, Updated]
 * - sm and up: full 9-column table
 */
const GRID_MOBILE = "grid grid-cols-[1.8fr,1fr,0.9fr,0.9fr]";
const GRID_DESKTOP =
  "sm:grid-cols-[2.2fr,1fr,0.9fr,1.1fr,1.1fr,1.2fr,0.9fr,0.9fr,1fr]";

export default function TableHeader() {
  return (
    <div
      className={`${GRID_MOBILE} ${GRID_DESKTOP} px-4 py-2 table-sticky border-b border-border/70`}
      role="row"
    >
      <HeaderCell>Token</HeaderCell>

      {/* Price */}
      <HeaderCell sortable sortKey="price" align="right">
        Price
      </HeaderCell>

      {/* 24h % */}
      <HeaderCell sortable sortKey="change24h" align="right">
        24h %
      </HeaderCell>

      {/* Volume 24h (hidden on mobile) */}
      <HeaderCell
        className="hidden sm:block"
        sortable
        sortKey="volume24h"
        align="right"
      >
        Volume 24h
      </HeaderCell>

      {/* Liquidity (hidden on mobile) */}
      <HeaderCell
        className="hidden sm:block"
        sortable
        sortKey="liquidity"
        align="right"
      >
        Liquidity
      </HeaderCell>

      {/* Mkt Cap (hidden on mobile) */}
      <HeaderCell
        className="hidden sm:block"
        sortable
        sortKey="marketCap"
        align="right"
      >
        Mkt Cap
      </HeaderCell>

      {/* Holders (hidden on mobile) */}
      <HeaderCell className="hidden sm:block" align="right">
        Holders
      </HeaderCell>

      {/* Chain (hidden on mobile) */}
      <HeaderCell className="hidden sm:block">Chain</HeaderCell>

      {/* Updated */}
      <HeaderCell sortable sortKey="updatedAt" align="right">
        Updated
      </HeaderCell>
    </div>
  );
}
