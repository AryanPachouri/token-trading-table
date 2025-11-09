export function formatCurrency(n: number): string {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 6 });
}
export function formatCompactCurrency(n: number): string {
  return Intl.NumberFormat(undefined, { notation: "compact", style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);
}
export function formatPercent(n: number): string {
  return `${n >= 0 ? "+" : ""}${n.toFixed(2)}%`;
}
