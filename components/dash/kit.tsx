"use client";
import * as stylex from "@stylexjs/stylex";
import { Check, CircleAlert, Clock, LoaderCircle, Minus } from "lucide-react";
import { ask } from "@/components/Confirm";

/** Small building blocks. Each dashboard composes its own screens from these plus its own StyleX. */
export type Tone = "good" | "warn" | "bad" | "info" | "plain";

export function Stats({ children }: { children: React.ReactNode }) {
  return <div {...stylex.props(s.stats)}>{children}</div>;
}

export function Stat({ label, value, note, tone = "plain", icon: Icon }: { label: string; value: React.ReactNode; note?: string; tone?: Tone; icon?: React.ComponentType<{ size?: number; "aria-hidden"?: boolean }> }) {
  return (
    <div {...stylex.props(s.stat, edge[tone])}>
      <span {...stylex.props(s.statLabel)}>{Icon && <Icon size={16} aria-hidden />}{label}</span>
      <strong key={String(value)} {...stylex.props(s.statValue)}>{value}</strong>
      {note && <span {...stylex.props(s.note)}>{note}</span>}
    </div>
  );
}

export function Panel({ title, note, action, children }: { title: string; note?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section {...stylex.props(s.panel)}>
      <div {...stylex.props(s.panelHead)}>
        <div><h2 {...stylex.props(s.h2)}>{title}</h2>{note && <p {...stylex.props(s.note)}>{note}</p>}</div>
        {action}
      </div>
      {children}
    </section>
  );
}

const PILL_ICONS = { good: Check, warn: Clock, bad: CircleAlert, info: LoaderCircle, plain: Minus };

/** Status always shows an icon and a word, so colour is never the only signal. */
export function Pill({ tone = "plain", children }: { tone?: Tone; children: React.ReactNode }) {
  const Icon = PILL_ICONS[tone];
  return <span {...stylex.props(s.pill, fill[tone])}><Icon size={13} aria-hidden />{children}</span>;
}

/**
 * Action of a workboard. A change of state asks first in a dialog; `direct` is for view switches and navigation.
 */
export function ActionButton({ primary, direct, onClick, ...props }: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "onClick"> & { primary?: boolean; direct?: boolean; onClick?: () => void }) {
  const press = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!onClick) return;
    if (direct || props["aria-pressed"] !== undefined) return onClick();
    const el = e.currentTarget;
    const about = el.closest("li, tr, article")?.querySelector("strong, h3, h4, td")?.textContent ?? "";
    ask({ title: el.getAttribute("aria-label") || el.textContent?.trim() || "", body: about && <strong>{about}</strong>, run: onClick });
  };
  return <button type="button" data-act {...props} onClick={press} {...stylex.props(s.btn, primary && s.btnPrimary, props.disabled && s.btnOff)} />;
}

/** Horizontal bars with the value written on each row. */
export function Bars({ label, rows, format = String }: { label: string; rows: { label: string; value: number; tone?: Tone }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul aria-label={label} {...stylex.props(s.bars)}>
      {rows.map((r) => (
        <li key={r.label} {...stylex.props(s.barRow)}>
          <span {...stylex.props(s.barText)}><span>{r.label}</span><strong>{format(r.value)}</strong></span>
          <span aria-hidden {...stylex.props(s.track)}><span {...stylex.props(s.barFill(`${Math.max(0, r.value) / max * 100}%`), r.tone && solid[r.tone])} /></span>
        </li>
      ))}
    </ul>
  );
}

/** Vertical columns for a short time series (days, weeks). */
export function Columns({ label, rows, format = String }: { label: string; rows: { label: string; value: number; highlight?: boolean }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <ul aria-label={label} {...stylex.props(s.cols)}>
      {rows.map((r, i) => (
        <li key={i} {...stylex.props(s.col)}>
          <strong {...stylex.props(s.colValue)}>{format(r.value)}</strong>
          <span aria-hidden {...stylex.props(s.colFill(`${Math.max(0, r.value) / max * 120}px`), r.highlight && s.colOn)} />
          <span {...stylex.props(s.colLabel)}>{r.label}</span>
        </li>
      ))}
    </ul>
  );
}

const growX = stylex.keyframes({ from: { transform: "scaleX(0)" } });
const growY = stylex.keyframes({ from: { transform: "scaleY(0)" } });
const s = stylex.create({
  stats: { display: "grid", gap: 10, gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", "@media (min-width: 900px)": "repeat(auto-fit, minmax(180px, 1fr))" } },
  stat: { display: "flex", flexDirection: "column", gap: 2, padding: 14, borderRadius: "var(--radius, 16px)", backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", borderTopWidth: 4, minWidth: 0 },
  statLabel: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)" },
  statValue: { fontSize: 24, lineHeight: 1.25, animation: "fade 400ms both", overflowWrap: "anywhere" },
  note: { fontSize: 13, color: "var(--muted)" },
  panel: { display: "grid", gap: 12, gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", padding: 16, borderRadius: "var(--radius, 18px)", backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", minWidth: 0 },
  panelHead: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 },
  h2: { fontSize: 16 },
  pill: { display: "inline-flex", alignItems: "center", gap: 4, paddingInline: 10, borderRadius: 99, fontSize: 12, fontWeight: 600, lineHeight: "22px", whiteSpace: "nowrap" },
  btn: { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, minHeight: 40, paddingInline: 14, borderRadius: 10, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", fontSize: 14, fontWeight: 600, transition: "transform 150ms", transform: { default: "none", ":active": "scale(0.95)" } },
  btnPrimary: { backgroundColor: "var(--brand)", color: "var(--brandInk)", borderColor: "var(--brand)" },
  btnOff: { opacity: 0.45, cursor: "not-allowed" },
  bars: { display: "grid", gap: 10 },
  barRow: { display: "grid", gap: 4 },
  barText: { display: "flex", justifyContent: "space-between", gap: 8, fontSize: 13 },
  track: { height: 10, borderRadius: 99, backgroundColor: "color-mix(in srgb, var(--muted) 18%, transparent)", overflow: "hidden" },
  barFill: (width: string) => ({ display: "block", height: "100%", width, borderRadius: 99, backgroundColor: "var(--brand)", transition: "width 500ms cubic-bezier(0.2,0.7,0.2,1)", transformOrigin: "left", animationName: growX, animationDuration: "900ms", animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }),
  cols: { display: "flex", alignItems: "flex-end", gap: 6, minHeight: 160 },
  col: { flex: "1 1 0", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 },
  colValue: { fontSize: 11 },
  colFill: (height: string) => ({ width: "100%", maxWidth: 40, height, minHeight: 2, borderRadius: 6, backgroundColor: "color-mix(in srgb, var(--brand) 45%, var(--surface))", transition: "height 500ms", transformOrigin: "bottom", animationName: growY, animationDuration: "900ms", animationTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)" }),
  colOn: { backgroundColor: "var(--accent)" },
  colLabel: { fontSize: 11, color: "var(--muted)", whiteSpace: "nowrap" },
});
const fill = stylex.create({
  good: { color: "var(--ok, #0b6b42)", backgroundColor: "color-mix(in srgb, var(--ok, #0b6b42) 13%, var(--surface))" },
  warn: { color: "var(--warn, #8a5200)", backgroundColor: "color-mix(in srgb, var(--warn, #8a5200) 13%, var(--surface))" },
  bad: { color: "var(--bad, #b3261e)", backgroundColor: "color-mix(in srgb, var(--bad, #b3261e) 13%, var(--surface))" },
  info: { color: "var(--info, #1b55c4)", backgroundColor: "color-mix(in srgb, var(--info, #1b55c4) 13%, var(--surface))" },
  plain: { color: "var(--idle, #565f6e)", backgroundColor: "color-mix(in srgb, var(--idle, #565f6e) 13%, var(--surface))" },
});
const edge = stylex.create({ good: { borderTopColor: "var(--ok, #0b6b42)" }, warn: { borderTopColor: "var(--warn, #8a5200)" }, bad: { borderTopColor: "var(--bad, #b3261e)" }, info: { borderTopColor: "var(--info, #1b55c4)" }, plain: { borderTopColor: "var(--line)" } });
const solid = stylex.create({ good: { backgroundColor: "var(--ok, #0b6b42)" }, warn: { backgroundColor: "var(--warn, #8a5200)" }, bad: { backgroundColor: "var(--bad, #b3261e)" }, info: { backgroundColor: "var(--info, #1b55c4)" }, plain: { backgroundColor: "var(--idle, #565f6e)" } });
