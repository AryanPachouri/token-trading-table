"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Token } from "@/features/tokens/types";
import { formatCurrency, formatCompactCurrency, formatPercent } from "@/lib/format";

export default function RowDetailsDialog({ token }: { token: Token }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-sm underline text-accent hover:opacity-80">
          View Details
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{token.symbol} / {token.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-text-muted">Address:</span>
            <span className="font-mono truncate">{token.address}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-text-muted">Price:</span>
            <span>{formatCurrency(token.price)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-text-muted">24h %:</span>
            <span className={token.change24h >= 0 ? "text-green-400" : "text-red-400"}>
              {formatPercent(token.change24h)}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-text-muted">Liquidity:</span>
            <span>{formatCompactCurrency(token.liquidity)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-text-muted">Mkt Cap:</span>
            <span>{formatCompactCurrency(token.marketCap)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-text-muted">Chain:</span>
            <span>{token.chain}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
