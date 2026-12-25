"use client";
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

/** Keeps something mounted for `ms` after it closes, so it can animate out. */
export function useExit(open: boolean, ms = 180) {
  const [kept, setKept] = useState(open);
  if (open && !kept) setKept(true);
  useEffect(() => {
    if (open || !kept) return;
    const timer = setTimeout(() => setKept(false), ms);
    return () => clearTimeout(timer);
  }, [open, kept, ms]);
  return { mounted: open || kept, leaving: !open && kept };
}

/** Runs a state change inside a view transition, so a moved card travels to its new place. */
export function animate(change: () => void) {
  const doc = document as Document & { startViewTransition?: (fn: () => void) => unknown };
  if (!doc.startViewTransition || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) change();
  else doc.startViewTransition(() => flushSync(change));
}
