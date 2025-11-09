import { useEffect, useRef, useState } from "react";

/**
 * Returns a className that animates green when value rises and red when it falls.
 * Stable across re-renders using previous value ref keyed by id.
 */
export function useColorFlash(id: string, value: number) {
  const prev = useRef<number | null>(null);
  const [cls, setCls] = useState("");

  useEffect(() => {
    if (prev.current === null) {
      prev.current = value;
      return;
    }
    const diff = value - prev.current;
    prev.current = value;
    if (diff > 0) {
      setCls("animate-flashUp");
      const t = setTimeout(() => setCls(""), 600);
      return () => clearTimeout(t);
    } else if (diff < 0) {
      setCls("animate-flashDown");
      const t = setTimeout(() => setCls(""), 600);
      return () => clearTimeout(t);
    }
  }, [id, value]);

  return cls;
}
