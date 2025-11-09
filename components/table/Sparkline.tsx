"use client";
import { memo } from "react";

type Props = { values: number[]; width?: number; height?: number };

export default memo(function Sparkline({ values, width = 56, height = 18 }: Props) {
  const n = values.length;
  if (n === 0) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = (i / (n - 1)) * (width - 2) + 1;
    const y = height - 1 - ((v - min) / range) * (height - 2);
    return `${x},${y}`;
  });

  // Safe access under noUncheckedIndexedAccess
  const first = values[0] ?? 0;
  const last = values[n - 1] ?? first;
  const up = last >= first;

  return (
    <svg width={width} height={height} className="opacity-80">
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={up ? "rgb(34,197,94)" : "rgb(239,68,68)"}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
});
