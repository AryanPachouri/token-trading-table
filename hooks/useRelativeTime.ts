import { useEffect, useState } from "react";

function normalizeTs(ts: number) {
  return ts < 1e12 ? ts * 1000 : ts; // seconds -> ms
}

export function useRelativeTime(ts: number, refreshMs = 30_000) {
  const [label, setLabel] = useState("");
  useEffect(() => {
    const target = normalizeTs(ts);
    const update = () => {
      const s = Math.max(0, Math.floor((Date.now() - target) / 1000));
      if (s < 45) setLabel("just now");
      else if (s < 3600) setLabel(`${Math.floor(s / 60)}m ago`);
      else if (s < 86400) setLabel(`${Math.floor(s / 3600)}h ago`);
      else setLabel(`${Math.floor(s / 86400)}d ago`);
    };
    update();
    const id = setInterval(update, refreshMs);
    return () => clearInterval(id);
  }, [ts, refreshMs]);
  return label;
}
