"use client";

import { cn } from "@/lib/cn";
import { Token } from "@/features/tokens/types";
import { useRelativeTime } from "@/hooks/useRelativeTime";
import { NumberCell } from "@/components/table/NumberCell";
import Sparkline from "@/components/table/Sparkline";
import { ChainBadge } from "@/components/table/ChainBadge";
import { Star, Copy } from "lucide-react";
import { toast } from "sonner";

/**
 * Responsive grid:
 * - mobile: 4 columns [Token, Price, 24h%, Updated]
 * - sm and up: full 9-column grid
 */
const GRID_MOBILE = "grid grid-cols-[1.8fr,1fr,0.9fr,0.9fr]";
const GRID_DESKTOP =
  "sm:grid-cols-[2.2fr,1fr,0.9fr,1.1fr,1.1fr,1.2fr,0.9fr,0.9fr,1fr]";

export default function TokenRow({ token }: { token: Token }) {
  const relative = useRelativeTime(token.updatedAt);

  const copy = () => {
    navigator.clipboard.writeText(token.address);
    toast.success("Address copied");
  };

  return (
    <div
      className={cn(
        GRID_MOBILE,
        GRID_DESKTOP,
        "items-center px-4 py-3 border-b border-white/5 hover:bg-white/5 transition table-row"
      )}
      role="row"
    >
      {/* Token */}
      <div className="min-w-0" role="cell">
        <div className="flex items-center gap-3 min-w-0">
          <Star
            size={16}
            className="opacity-60 hover:opacity-100 cursor-pointer shrink-0"
          />
          <div className="h-7 w-7 rounded-full bg-white/10 ring-1 ring-white/10 shrink-0" />
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">
              {token.symbol} / {token.name}
            </div>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span className="truncate">
                {token.address.slice(0, 6)}…{token.address.slice(-4)}
              </span>
              <button
                onClick={copy}
                className="text-white/50 hover:text-white"
                aria-label="Copy address"
                title="Copy address"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Tiny meta row visible only on mobile to show the hidden columns */}
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-white/70 sm:hidden">
          <span>
            Vol:{" "}
            <NumberCell value={token.volume24h} format="compactCurrency" />
          </span>
          <span>
            Lq:{" "}
            <NumberCell value={token.liquidity} format="compactCurrency" />
          </span>
          <span>
            MCap:{" "}
            <NumberCell value={token.marketCap} format="compactCurrency" />
          </span>
          <span>H: {token.holders.toLocaleString()}</span>
          {/* Chain badge on mobile sits in meta line */}
          <span className="inline-flex items-center">
            <ChainBadge chain={token.chain} />
          </span>
        </div>
      </div>

      {/* Price (right) */}
      <div className="flex items-center justify-end gap-2" role="cell">
        {/* sparkline hidden on mobile to save width */}
        <div className="hidden sm:block">
          <Sparkline
            values={[token.price * 0.99, token.price * 1.01, token.price]}
          />
        </div>
        <NumberCell value={token.price} format="currency" />
      </div>

      {/* 24h % */}
      <div className="text-right" role="cell">
        <NumberCell value={token.change24h} format="percent" colored />
      </div>

      {/* Volume 24h (hidden on mobile) */}
      <div className="hidden sm:block text-right" role="cell">
        <NumberCell value={token.volume24h} format="compactCurrency" />
      </div>

      {/* Liquidity (hidden on mobile) */}
      <div className="hidden sm:block text-right" role="cell">
        <NumberCell value={token.liquidity} format="compactCurrency" />
      </div>

      {/* Market Cap (hidden on mobile) */}
      <div className="hidden sm:block text-right" role="cell">
        <NumberCell value={token.marketCap} format="compactCurrency" />
      </div>

      {/* Holders (hidden on mobile) */}
      <div className="hidden sm:block text-right text-sm" role="cell">
        {token.holders.toLocaleString()}
      </div>

      {/* Chain (hidden on mobile; moved to meta line) */}
      <div className="hidden sm:block text-left" role="cell">
        <ChainBadge chain={token.chain} />
      </div>

      {/* Updated (right) */}
      <div className="text-right text-xs text-white/70" role="cell">
        {relative}
      </div>
    </div>
  );
}
