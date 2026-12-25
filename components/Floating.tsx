"use client";
import * as stylex from "@stylexjs/stylex";
import { useLayoutEffect, useRef, type RefObject } from "react";

const GAP = 6;
const EDGE = 8;

/**
 * The one floating layer for dropdowns and pickers. It is a manual popover: the browser draws it in the top layer
 * (above modal dialogs, never clipped by overflow) while it stays inside the field in the DOM, so focus, clicks and
 * screen readers keep working. It opens upward when there is no room below and follows the anchor every frame.
 */
export function Floating({ anchor, children, maxHeight, minWidth = 0, id, role, leaving }: {
  anchor: RefObject<HTMLElement | null>; children: React.ReactNode; maxHeight: number; minWidth?: number;
  id?: string; role?: string; leaving?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    el.showPopover?.();
    let frame = 0;
    let last = "";
    const place = () => {
      frame = requestAnimationFrame(place);
      const box = anchor.current?.getBoundingClientRect();
      if (!box) return;
      const view = window.visualViewport;
      const top = view?.offsetTop ?? 0;
      const bottom = top + (view?.height ?? window.innerHeight);
      const screen = document.documentElement.clientWidth;
      const natural = el.scrollHeight + 2;
      const key = [box.x, box.y, box.width, box.height, top, bottom, screen, natural].join();
      if (key === last) return;
      last = key;
      const below = bottom - box.bottom - GAP - EDGE;
      const above = box.top - top - GAP - EDGE;
      const up = below < Math.min(natural, maxHeight) && above > below;
      const height = Math.max(0, Math.min(maxHeight, up ? above : below));
      const width = Math.min(Math.max(box.width, minWidth), screen - EDGE * 2);
      el.style.width = `${width}px`;
      el.style.maxHeight = `${height}px`;
      el.style.left = `${Math.max(EDGE, Math.min(box.left, screen - width - EDGE))}px`;
      el.style.top = `${up ? box.top - GAP - Math.min(height, natural) : box.bottom + GAP}px`;
      el.dataset.side = up ? "top" : "bottom";
    };
    place();
    return () => cancelAnimationFrame(frame);
  }, [anchor, maxHeight, minWidth]);
  return (
    // Keeping the press from moving focus lets people scroll the list without closing it.
    <div ref={ref} popover="manual" id={id} role={role} data-floating onMouseDown={(e) => e.preventDefault()} {...stylex.props(s.layer, leaving && s.leaving)}>
      {children}
    </div>
  );
}

const appear = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const vanish = stylex.keyframes({ to: { opacity: 0 } });
const s = stylex.create({
  // Replaces the browser's default popover box (centred, bordered, system colours).
  layer: { position: "fixed", inset: "auto", margin: 0, padding: 0, overflowY: "auto", overscrollBehavior: "contain", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", borderRadius: 14, backgroundColor: "var(--surface)", color: "var(--ink)", boxShadow: "0 12px 32px rgba(0,0,0,0.16)", animationName: appear, animationDuration: "180ms" },
  leaving: { animationName: vanish, animationDuration: "140ms", animationFillMode: "forwards", pointerEvents: "none" },
});
