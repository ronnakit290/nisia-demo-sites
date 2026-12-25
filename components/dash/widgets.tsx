"use client";
import * as stylex from "@stylexjs/stylex";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useExit } from "@/components/motion";

/** A short label on hover, keyboard focus or tap, for controls that only show an icon. */
export function Tip({ label, children, onClick, active, ...rest }: { label: string; children: React.ReactNode; onClick?: () => void; active?: boolean } & Record<`data-${string}`, string | boolean | undefined>) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null);
  const [shown, setShown] = useState(false);
  const { mounted, leaving } = useExit(shown, 150);
  const open = (e: React.SyntheticEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2, 90), window.innerWidth - 90);
    setAt({ x, y: r.top > 56 ? r.top - 8 : r.bottom + 44 });
    setShown(true);
  };
  const close = () => setShown(false);
  return (
    <>
      <button type="button" {...rest} aria-label={label} aria-pressed={active} onClick={() => { close(); onClick?.(); }} onMouseEnter={open} onMouseLeave={close} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) open(e); }} onBlur={close}
        onPointerDown={(e) => { if (e.pointerType !== "mouse" && !onClick) open(e); }} onKeyDown={(e) => { if (e.key === "Escape") close(); }} {...stylex.props(s.tipBtn, active && s.tipOn)}>{children}</button>
      {at && mounted && createPortal(<span role="tooltip" {...stylex.props(s.tip(at.x, at.y), leaving && s.tipLeaving)}>{label}</span>, document.body)}
    </>
  );
}

/** Counts up to a number after mounting. The real value is what renders first. */
export function CountUp({ value, format = (x: number) => String(x) }: { value: number; format?: (n: number) => string }) {
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden) return;
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      setShown(p < 1 ? Math.round(value * (1 - (1 - p) ** 3)) : null);
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    // A background tab pauses frames; never leave a half-counted figure behind.
    const done = setTimeout(() => setShown(null), 1100);
    return () => { cancelAnimationFrame(frame); clearTimeout(done); setShown(null); };
  }, [value]);
  return <>{format(shown ?? value)}</>;
}

export type Kpi = { label: string; value: number; format?: (n: number) => string; trend?: { text: string; good: boolean; up: boolean }; go?: () => void };

export function Kpis({ items, look = "card" }: { items: Kpi[]; look?: "card" | "strip" | "under" }) {
  return (
    <ul {...stylex.props(s.kpis, look === "strip" && s.strip)}>
      {items.map((k) => (
        <li key={k.label} {...stylex.props(s.kpiItem)}>
          <button type="button" onClick={k.go} {...stylex.props(s.kpi, look === "strip" && s.kpiStrip, look === "under" && s.kpiUnder)}>
            <span {...stylex.props(s.small)}>{k.label}</span>
            <strong {...stylex.props(s.big)}><CountUp value={k.value} format={k.format} /></strong>
            {k.trend && <span {...stylex.props(s.trend, k.trend.good ? s.good : s.bad)}>{k.trend.up ? <TrendingUp size={14} aria-hidden /> : <TrendingDown size={14} aria-hidden />}{k.trend.text}</span>}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function Ring({ value, max, size = 96, label, color = "var(--brand)" }: { value: number; max: number; size?: number; label: string; color?: string }) {
  const share = max ? Math.min(1, Math.max(0, value / max)) : 0;
  return (
    <span role="img" aria-label={label} {...stylex.props(s.ring(`conic-gradient(${color} calc(var(--sweep) * ${share * 360}deg), color-mix(in srgb, var(--muted) 22%, transparent) 0)`, size))}>
      <span aria-hidden {...stylex.props(s.hole)}>{label}</span>
    </span>
  );
}

const rise = stylex.keyframes({ from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } });
const tipIn = stylex.keyframes({ from: { opacity: 0, marginTop: 6 }, to: { opacity: 1, marginTop: 0 } });
const tipOut = stylex.keyframes({ to: { opacity: 0, marginTop: 6 } });
const s = stylex.create({
  tipBtn: { display: "inline-flex", alignItems: "center", justifyContent: "center", position: "relative", flexShrink: 0, minWidth: 40, minHeight: 40, paddingInline: 8, gap: 4, borderRadius: "var(--radius-sm, 12px)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", color: "inherit", transform: { default: "none", ":active": "scale(0.96)" }, transition: "transform 150ms, background-color 200ms" },
  tipOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  tip: (x: number, y: number) => ({ position: "fixed", left: x, top: y, transform: "translate(-50%, -100%)", zIndex: 120, pointerEvents: "none", width: "max-content", maxWidth: 170, paddingBlock: 4, paddingInline: 10, borderRadius: 8, fontSize: 12, textAlign: "center", backgroundColor: "#111418", color: "#fff", animationName: tipIn, animationDuration: "150ms" }),
  tipLeaving: { animationName: tipOut, animationDuration: "150ms", animationFillMode: "forwards" },
  kpis: { margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 12, gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (min-width: 1100px)": "repeat(4, minmax(0, 1fr))" } },
  strip: { gap: 1, backgroundColor: "var(--line)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  kpiItem: { display: "grid", minWidth: 0, animationName: rise, animationDuration: "600ms", animationFillMode: "both", animationDelay: { default: "60ms", ":nth-child(2)": "120ms", ":nth-child(3)": "180ms", ":nth-child(4)": "240ms" } },
  kpi: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2, minWidth: 0, padding: 14, textAlign: "start", color: "inherit", borderRadius: "var(--radius)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", transform: { default: "none", ":hover": "translateY(-3px)" }, transition: "transform 200ms" },
  kpiStrip: { borderRadius: 0, borderWidth: 0, borderTopWidth: 3, borderTopColor: "var(--brand)" },
  kpiUnder: { borderBottomWidth: 4, borderBottomColor: "var(--brand)" },
  small: { fontSize: 13, color: "var(--muted)" },
  big: { fontSize: { default: 26, "@media (max-width: 480px)": 20 }, lineHeight: 1.3, fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" },
  trend: { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 700 },
  good: { color: "var(--ok)" },
  bad: { color: "var(--bad)" },
  ring: (backgroundImage: string, size: number) => ({ display: "grid", placeItems: "center", flexShrink: 0, width: size, height: size, borderRadius: "50%", backgroundImage, animationName: "sweep", animationDuration: "900ms", animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)", animationFillMode: "backwards" }),
  hole: { display: "grid", placeItems: "center", width: "74%", height: "74%", borderRadius: "50%", backgroundColor: "var(--surface)", fontSize: 14, fontWeight: 700, textAlign: "center" },
});
