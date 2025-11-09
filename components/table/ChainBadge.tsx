"use client";
import { cn } from "@/lib/cn";

const palette: Record<string, string> = {
  eth: "bg-[#243B55]/40 text-[#8AB4FF] border-[#2A3F5F]",
  bsc: "bg-[#2F2A12]/40 text-[#FCD34D] border-[#4A3F16]",
  sol: "bg-[#1a1b2e]/40 text-[#7DD3FC] border-[#2b2d4a]",
  polygon: "bg-[#2b1f33]/40 text-[#E9D5FF] border-[#3a2946]",
  base: "bg-[#0e1b2b]/40 text-[#93C5FD] border-[#1b2e47]"
};

export function ChainBadge({ chain }: { chain: string }) {
  const style = palette[chain] ?? "bg-surface text-text border-border";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs",
        style
      )}
    >
      {chain}
    </span>
  );
}
