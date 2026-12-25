"use client";
import { useCallback, useEffect, useState } from "react";
import { toISODate } from "./datetime";

/**
 * Demo data lives in the browser. `seed(today)` builds it with dates relative to today.
 * Stored data is rebuilt on a new day so "today" lists never go stale.
 * `state` is null during static rendering and the first paint.
 */
export function useDemoState<T>(key: string, seed: (today: string) => T) {
  const [box, setBox] = useState<{ day: string; data: T } | null>(null);
  const storageKey = `demo-dash:${key}:v2`;
  useEffect(() => {
    const day = toISODate(new Date());
    let data: T | undefined;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (saved?.day === day) data = saved.data;
    } catch {}
    setBox({ day, data: data ?? seed(day) });
  }, [storageKey]);
  const save = (next: { day: string; data: T }) => {
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch {}
    return next;
  };
  const update = useCallback((fn: (data: T) => T) => setBox((b) => (b ? save({ day: b.day, data: fn(b.data) }) : b)), [storageKey]);
  const reset = useCallback(() => setBox((b) => (b ? save({ day: b.day, data: seed(b.day) }) : b)), [storageKey]);
  return { state: box?.data ?? null, today: box?.day ?? "", update, reset };
}
