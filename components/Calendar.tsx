"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useEffect, useState } from "react";
import { HTML_LANG, l, type Lang } from "@/lib/i18n";
import { pad, parseISODate, toISODate } from "@/lib/datetime";

const T = { prev: l("เดือนก่อนหน้า", "Previous month", "上个月"), next: l("เดือนถัดไป", "Next month", "下个月") };

/**
 * Month calendar. `marks` maps "YYYY-MM-DD" to a short badge (price, event, "full").
 * Dates before `min` and dates where isDisabled returns true cannot be picked.
 */
export function Calendar({ lang, value, onSelect, min, isDisabled, marks, rangeStart, rangeEnd }: {
  lang: Lang; value?: string; onSelect?: (isoDate: string) => void; min?: string; isDisabled?: (isoDate: string) => boolean;
  marks?: Record<string, string>; rangeStart?: string; rangeEnd?: string;
}) {
  // "today" is only known in the browser; render after mount to keep static HTML stable.
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [today, setToday] = useState("");
  useEffect(() => {
    const base = value || min ? parseISODate(value || min!) : new Date();
    setView({ y: base.getFullYear(), m: base.getMonth() });
    setToday(toISODate(new Date()));
  }, []);
  if (!view) return <div {...stylex.props(s.placeholder)} />;
  const move = (n: number) => { const d = new Date(view.y, view.m + n, 1); setView({ y: d.getFullYear(), m: d.getMonth() }); };
  const locale = lang === "th" ? "th-TH-u-ca-buddhist" : HTML_LANG[lang];
  const title = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(view.y, view.m, 1));
  const weekdays = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(HTML_LANG[lang], { weekday: "narrow" }).format(new Date(2026, 1, 1 + i)));
  const first = new Date(view.y, view.m, 1).getDay();
  const days = new Date(view.y, view.m + 1, 0).getDate();
  return (
    <div {...stylex.props(s.cal)}>
      <div {...stylex.props(s.head)}>
        <button type="button" aria-label={T.prev[lang]} onClick={() => move(-1)} {...stylex.props(s.nav)}><ChevronLeft size={18} aria-hidden /></button>
        <strong>{title}</strong>
        <button type="button" aria-label={T.next[lang]} onClick={() => move(1)} {...stylex.props(s.nav)}><ChevronRight size={18} aria-hidden /></button>
      </div>
      <div key={`${view.y}-${view.m}`} {...stylex.props(s.grid)}>
        {weekdays.map((w, i) => <span key={i} {...stylex.props(s.week)}>{w}</span>)}
        {Array.from({ length: first }, (_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const iso = `${view.y}-${pad(view.m + 1)}-${pad(i + 1)}`;
          const off = !!(min && iso < min) || !!isDisabled?.(iso);
          const on = iso === value || iso === rangeStart || iso === rangeEnd;
          const between = !!(rangeStart && rangeEnd && iso > rangeStart && iso < rangeEnd);
          return (
            <button key={iso} type="button" data-date={iso} disabled={off} aria-pressed={on} onClick={() => onSelect?.(iso)} {...stylex.props(s.day, between && s.between, on && s.on, iso === today && s.today, off && s.off)}>
              <span>{i + 1}</span>
              {marks?.[iso] && <small {...stylex.props(s.mark)}>{marks[iso]}</small>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const s = stylex.create({
  placeholder: { minHeight: 300 },
  cal: { display: "grid", gap: 8, minWidth: 0 },
  head: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  nav: { width: 40, height: 40, borderRadius: 99, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent" },
  grid: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 3, animation: "fade 250ms both" },
  week: { textAlign: "center", fontSize: 12, color: "var(--muted)" },
  day: { minHeight: 42, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 0, borderRadius: 10, borderWidth: 1, borderStyle: "solid", borderColor: "transparent", backgroundColor: { default: "transparent", ":hover": "color-mix(in srgb, var(--brand) 12%, transparent)" } },
  between: { backgroundColor: "color-mix(in srgb, var(--brand) 18%, transparent)" },
  on: { backgroundColor: { default: "var(--brand)", ":hover": "var(--brand)" }, color: "var(--brandInk)" },
  today: { borderColor: "var(--accent)" },
  off: { opacity: 0.35, cursor: "not-allowed" },
  mark: { fontSize: 9, lineHeight: 1.1, maxWidth: "100%", overflow: "hidden", whiteSpace: "nowrap" },
});
