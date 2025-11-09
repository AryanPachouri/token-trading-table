"use client";

import { cn } from "@/lib/cn";

export function formatCompact(n: number) {
  return Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 2 }).format(n);
}
export function formatCurrency(n: number) {
  return `$${Intl.NumberFormat("en", { maximumFractionDigits: 6 }).format(n)}`;
}

export function NumberCell({
  value,
  className,
  colored = false,
  format = "number"
}: {
  value: number;
  className?: string;
  colored?: boolean;
  format?: "number" | "currency" | "compactCurrency" | "percent";
}) {
  let text = String(value);
  if (format === "currency") text = formatCurrency(value);
  if (format === "compactCurrency") text = `$${formatCompact(value)}`;
  if (format === "percent") text = `${value >= 0 ? "+" : ""}${value.toFixed(2)}%`;

  const color =
    colored && format === "percent"
      ? value >= 0
        ? "text-good"
        : "text-bad"
      : "text-text";

  return <span className={cn("font-mono tabular-nums", color, className)}>{text}</span>;
}

export default NumberCell;
