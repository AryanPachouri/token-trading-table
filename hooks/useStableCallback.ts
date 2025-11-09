import { useCallback, useRef } from "react";

export function useStableCallback<T extends (...args: any[]) => unknown>(fn: T): T {
  const ref = useRef(fn);
  ref.current = fn;
  // Create a stable wrapper that always calls the latest fn
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useCallback(((...args: Parameters<T>) => ref.current(...args)) as T, []);
}
