"use client";
import * as stylex from "@stylexjs/stylex";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { l, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, formatDateTime, pad, type DateTimeType } from "@/lib/datetime";
import { Calendar } from "./Calendar";
import { Floating } from "./Floating";
import { useExit } from "./motion";

const T = {
  none: l("ไม่พบรายการ", "No matches", "没有匹配项"), pickDate: l("เลือกวันที่", "Choose a date", "选择日期"),
  pickTime: l("เลือกเวลา", "Choose a time", "选择时间"), pickBoth: l("เลือกวันและเวลา", "Choose date and time", "选择日期和时间"),
};

export function TextField({ label, value, onChange, required, multiline, inputMode, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; required?: boolean; multiline?: boolean;
  inputMode?: "text" | "tel" | "email" | "numeric" | "search"; placeholder?: string;
}) {
  const id = useId();
  const common = { id, value, placeholder, required, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value), ...stylex.props(s.input, multiline && s.area) };
  return (
    <div {...stylex.props(s.field)}>
      <label htmlFor={id} {...stylex.props(s.label)}>{label}{required && " *"}</label>
      {multiline ? <textarea rows={3} {...common} /> : <input type="text" inputMode={inputMode} {...common} />}
    </div>
  );
}

export type Option = { value: string; label: string };

/**
 * Searchable select. Use this instead of the native select element. The list always floats (see Floating), so opening
 * it never moves the page. Opening highlights nothing: the value stays as it is until the first keystroke, which
 * empties the box (the value becomes a hint) so that typing replaces it. Leaving it empty or Escape keeps the value.
 */
export function Autocomplete({ lang, label, options, value, onChange, required, placeholder, inline }: {
  lang: Lang; label: string; options: Option[]; value: string; onChange: (v: string) => void; required?: boolean; placeholder?: string;
  /** Toolbar layout: label beside the box. */
  inline?: boolean;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  // null until the person types: the box keeps showing the current value while the list is open.
  const [query, setQuery] = useState<string | null>(null);
  const [at, setAt] = useState(0);
  const { mounted, leaving } = useExit(open, 140);
  const selected = options.find((o) => o.value === value);
  const list = options.filter((o) => o.label.toLowerCase().includes((query ?? "").trim().toLowerCase()));
  const control = useRef<HTMLDivElement>(null);
  const show = () => { setOpen(true); setAt(Math.max(0, options.findIndex((o) => o.value === value))); };
  const close = () => { setOpen(false); setQuery(null); };
  const pick = (o: Option) => { onChange(o.value); close(); };
  /** Empties the box before the first typed or pasted text lands, so it replaces the value and never appends. */
  const openForTyping = () => { if (!open || query === null) flushSync(() => { if (!open) show(); setQuery(""); }); };
  useEffect(() => {
    if (open) (document.getElementById(`${id}-${at}`) ?? document.getElementById(`${id}-list`))?.scrollIntoView({ block: "nearest" });
  }, [open, at, id]);
  return (
    <div {...stylex.props(s.field, inline && s.inline)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <label htmlFor={id} {...stylex.props(s.label, inline && s.nowrap)}>{label}{required && " *"}</label>
      <div {...stylex.props(s.box)}>
        {/* The arrow is placed against the input only, never against the list below it. */}
        <div ref={control} {...stylex.props(s.control)}>
          <input
            id={id} role="combobox" aria-activedescendant={open && list[at] ? `${id}-${at}` : undefined} aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list" autoComplete="off"
            value={query ?? selected?.label ?? ""} placeholder={query === "" ? selected?.label ?? placeholder : placeholder}
            onFocus={show} onClick={() => { if (!open) show(); }} onPaste={openForTyping}
            onChange={(e) => {
              // Input that arrives without a key press (voice, autofill) is appended to the value: keep only the new part.
              const text = e.target.value;
              const old = selected?.label ?? "";
              setQuery(query === null && old && text.startsWith(old) ? text.slice(old.length) : text); setOpen(true); setAt(0);
            }}
            onKeyDown={(e) => {
              // 229 is how phone keyboards and input methods report typing.
              if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key.length === 1 || e.key === "Backspace" || e.nativeEvent.keyCode === 229)) {
                if (query === null && e.key === "Backspace") e.preventDefault();
                openForTyping();
              }
              if (e.key === "ArrowDown") { e.preventDefault(); if (open) setAt(Math.max(0, Math.min(at + 1, list.length - 1))); else show(); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setAt(Math.max(at - 1, 0)); }
              else if (e.key === "Enter" && open && list[at]) { e.preventDefault(); pick(list[at]); }
              else if (e.key === "Escape" && open) { e.preventDefault(); close(); }
            }}
            {...stylex.props(s.input, s.combo, inline && s.small)}
          />
          <ChevronDown size={18} aria-hidden {...stylex.props(s.chevron, open && s.flip)} />
        </div>
        {mounted && (
          <Floating anchor={control} maxHeight={232} leaving={leaving}>
            <ul id={`${id}-list`} role="listbox" aria-label={label} {...stylex.props(s.list)}>
              {list.map((o, i) => (
                <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value}>
                  <button type="button" tabIndex={-1} onClick={() => pick(o)} {...stylex.props(s.option, i === at && s.optionAt, o.value === value && s.optionOn)}>
                    <span>{o.label}</span>{o.value === value && <Check size={16} aria-hidden />}
                  </button>
                </li>
              ))}
              {!list.length && <li {...stylex.props(s.none)}>{T.none[lang]}</li>}
            </ul>
          </Floating>
        )}
      </div>
    </div>
  );
}

const times = (from: number, to: number, step: number) => {
  const out: string[] = [];
  for (let m = from * 60; m <= to * 60; m += step) out.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  return out;
};

/** Central date/time input. Value: "YYYY-MM-DD", "HH:mm" or "YYYY-MM-DDTHH:mm". */
export function DateTimeField({ lang, label, type, format, value, onChange, required, min, isDisabled, hours = [9, 20], step = 30 }: {
  lang: Lang; label: string; type: DateTimeType; format?: string; value: string; onChange: (v: string) => void; required?: boolean;
  min?: string; isDisabled?: (isoDate: string) => boolean; hours?: [number, number]; step?: number;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);
  const [date, time] = type === "time" ? ["", value] : [value.slice(0, 10), value.slice(11)];
  const shown = formatDateTime(value, format ?? DEFAULT_FORMAT[type][lang]);
  const empty = type === "date" ? T.pickDate[lang] : type === "time" ? T.pickTime[lang] : T.pickBoth[lang];
  return (
    <div ref={root} {...stylex.props(s.field)}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); trigger.current?.focus(); } }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <span id={id} {...stylex.props(s.label)}>{label}{required && " *"}</span>
      <button ref={trigger} type="button" data-date-trigger aria-labelledby={id} aria-expanded={open} onClick={() => setOpen(!open)} {...stylex.props(s.input, s.trigger)}>{shown || empty}</button>
      {open && (
        <Floating anchor={trigger} maxHeight={520} minWidth={300} role="group">
          <div {...stylex.props(s.panel)}>
          {type !== "time" && (
            <Calendar lang={lang} value={date} min={min} isDisabled={isDisabled} onSelect={(d) => {
              if (type === "date") { onChange(d); setOpen(false); }
              else onChange(`${d}T${time || `${pad(hours[0])}:00`}`);
            }} />
          )}
          {type !== "date" && (
            <div {...stylex.props(s.times)}>
              {times(hours[0], hours[1], step).map((t) => (
                <button key={t} type="button" disabled={type === "datetime" && !date} onClick={() => { onChange(type === "time" ? t : `${date}T${t}`); setOpen(false); }} {...stylex.props(s.time, t === time && s.timeOn)}>{t}</button>
              ))}
            </div>
          )}
          </div>
        </Floating>
      )}
    </div>
  );
}

const s = stylex.create({
  field: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  label: { fontSize: 14, fontWeight: 600 },
  input: { width: "100%", minHeight: 46, paddingInline: 14, paddingBlock: 8, fontSize: 16, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  area: { resize: "vertical" },
  inline: { flexDirection: "row", alignItems: "center", gap: 8 },
  box: { position: "relative", flexGrow: 1, minWidth: 0 },
  control: { position: "relative" },
  combo: { paddingInlineEnd: 38, outline: { default: null, ":focus-visible": "none" }, borderColor: { default: "var(--line)", ":focus": "var(--brand)" }, boxShadow: { default: "none", ":focus": "0 0 0 1px var(--brand)" } },
  small: { minHeight: 40 },
  nowrap: { whiteSpace: "nowrap" },
  chevron: { position: "absolute", insetInlineEnd: 12, top: "50%", marginTop: -9, color: "var(--muted)", pointerEvents: "none", transition: "transform 200ms" },
  flip: { transform: "rotate(180deg)" },
  optionOn: { fontWeight: 700 },
  trigger: { textAlign: "start" },
  list: { padding: 6 },
  option: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, textAlign: "start", minHeight: 40, paddingInline: 10, borderWidth: 0, borderRadius: 8, backgroundColor: { default: "transparent", ":hover": "color-mix(in srgb, var(--brand) 12%, transparent)" } },
  optionAt: { backgroundColor: "color-mix(in srgb, var(--brand) 16%, transparent)" },
  none: { padding: 10, color: "var(--muted)" },
  panel: { padding: 10, display: "grid", gap: 10 },
  times: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(70px, 1fr))", gap: 6, maxHeight: 160, overflowY: "auto" },
  time: { minHeight: 38, borderRadius: 10, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", opacity: { default: 1, ":disabled": 0.4 } },
  timeOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
});
