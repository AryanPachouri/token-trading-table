import { cn } from "@/lib/cn";

export default function TableSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <div className="card overflow-hidden">
      <div className={cn("table-grid px-4 py-2 text-xs text-text-muted")}>
        {"Token Price 24h% Volume Liquidity MktCap Holders Chain Updated"
          .split(" ")
          .map((h) => (
            <div key={h} className="py-2">{h}</div>
          ))}
      </div>
      <div className="divide-y divide-border">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="table-grid px-4 py-3 animate-pulse">
            {Array.from({ length: 9 }).map((__, j) => (
              <div
                key={j}
                className="h-4 rounded bg-[rgba(255,255,255,0.06)]"
                style={{ width: j === 0 ? "60%" : "80%" }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
