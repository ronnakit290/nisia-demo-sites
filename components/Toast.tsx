"use client";
import * as stylex from "@stylexjs/stylex";
import { CircleCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useExit } from "./motion";

const EVENT = "demo:toast";
export const toast = (text: string) => window.dispatchEvent(new CustomEvent(EVENT, { detail: text }));

/** One message at a time, in the top layer so it also shows above an open dialog. */
export function Toaster() {
  const [item, setItem] = useState<{ id: number; text: string } | null>(null);
  const [open, setOpen] = useState(false);
  const { mounted, leaving } = useExit(open, 220);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let n = 0;
    const on = (e: Event) => { setItem({ id: ++n, text: (e as CustomEvent<string>).detail }); setOpen(true); };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  useEffect(() => {
    if (!item) return;
    const el = ref.current;
    if (el?.showPopover) { if (el.matches(":popover-open")) el.hidePopover(); el.showPopover(); }
    const timer = setTimeout(() => setOpen(false), 2600);
    return () => clearTimeout(timer);
  }, [item]);
  return (
    <div ref={ref} popover="manual" role="status" {...stylex.props(s.host)}>
      {mounted && item && <p key={item.id} {...stylex.props(s.toast, leaving && s.out)}><CircleCheck size={18} aria-hidden />{item.text}</p>}
    </div>
  );
}

const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "none" } });
const fall = stylex.keyframes({ to: { opacity: 0, transform: "translateY(16px)" } });
const s = stylex.create({
  host: { position: "fixed", inset: "auto 0 calc(env(safe-area-inset-bottom, 0px) + 88px) 0", margin: 0, marginInline: "auto", width: "fit-content", maxWidth: "92vw", padding: 0, borderWidth: 0, backgroundColor: "transparent", overflow: "visible", pointerEvents: "none" },
  toast: { display: "flex", alignItems: "center", gap: 8, margin: 0, paddingBlock: 10, paddingInline: 16, borderRadius: 999, fontSize: 14, backgroundColor: "#111418", color: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,0.28)", animationName: rise, animationDuration: "240ms" },
  out: { animationName: fall, animationDuration: "220ms", animationFillMode: "forwards" },
});
