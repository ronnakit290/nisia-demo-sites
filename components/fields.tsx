"use client";
import * as stylex from "@stylexjs/stylex";
import { useId, useState } from "react";
import { l, type Lang } from "@/lib/i18n";
import { DEFAULT_FORMAT, formatDateTime, pad, type DateTimeType } from "@/lib/datetime";
import { Calendar } from "./Calendar";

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

/** Searchable select. Use this instead of <select>. */
export function Autocomplete({ lang, label, options, value, onChange, required, placeholder }: {
  lang: Lang; label: string; options: Option[]; value: string; onChange: (v: string) => void; required?: boolean; placeholder?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const selected = options.find((o) => o.value === value);
  const list = options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()));
  const pick = (o: Option) => { onChange(o.value); setOpen(false); setQuery(""); };
  return (
    <div {...stylex.props(s.field)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setQuery(""); } }}>
      <label htmlFor={id} {...stylex.props(s.label)}>{label}{required && " *"}</label>
      <input
        id={id} role="combobox" aria-expanded={open} aria-controls={`${id}-list`} aria-autocomplete="list" autoComplete="off"
        value={open ? query : (selected?.label ?? "")} placeholder={selected?.label ?? placeholder}
        onFocus={() => { setOpen(true); setAt(0); }} onClick={() => setOpen(true)}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); setAt(0); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setAt(Math.min(at + 1, list.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setAt(Math.max(at - 1, 0)); }
          else if (e.key === "Enter" && open && list[at]) { e.preventDefault(); pick(list[at]); }
          else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); }
        }}
        {...stylex.props(s.input)}
      />
      {open && (
        <ul id={`${id}-list`} role="listbox" {...stylex.props(s.pop, s.list)}>
          {list.map((o, i) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(o)} {...stylex.props(s.option, i === at && s.optionAt)}>{o.label}</button>
            </li>
          ))}
          {!list.length && <li {...stylex.props(s.none)}>{T.none[lang]}</li>}
        </ul>
      )}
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
  const [date, time] = type === "time" ? ["", value] : [value.slice(0, 10), value.slice(11)];
  const shown = formatDateTime(value, format ?? DEFAULT_FORMAT[type][lang]);
  const empty = type === "date" ? T.pickDate[lang] : type === "time" ? T.pickTime[lang] : T.pickBoth[lang];
  return (
    <div {...stylex.props(s.field)} onKeyDown={(e) => { if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); } }}>
      <span id={id} {...stylex.props(s.label)}>{label}{required && " *"}</span>
      <button type="button" aria-labelledby={id} aria-expanded={open} onClick={() => setOpen(!open)} {...stylex.props(s.input, s.trigger)}>{shown || empty}</button>
      {open && (
        <div {...stylex.props(s.pop, s.panel)}>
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
      )}
    </div>
  );
}

const s = stylex.create({
  field: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 },
  label: { fontSize: 14, fontWeight: 600 },
  input: { width: "100%", minHeight: 46, paddingInline: 14, paddingBlock: 8, fontSize: 16, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)" },
  area: { resize: "vertical" },
  trigger: { textAlign: "start" },
  pop: { borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", borderRadius: 14, backgroundColor: "var(--surface)", animation: "rise 180ms both" },
  list: { maxHeight: 220, overflowY: "auto", padding: 6 },
  option: { width: "100%", textAlign: "start", minHeight: 40, paddingInline: 10, borderWidth: 0, borderRadius: 8, backgroundColor: { default: "transparent", ":hover": "color-mix(in srgb, var(--brand) 12%, transparent)" } },
  optionAt: { backgroundColor: "color-mix(in srgb, var(--brand) 16%, transparent)" },
  none: { padding: 10, color: "var(--muted)" },
  panel: { padding: 10, display: "grid", gap: 10 },
  times: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(70px, 1fr))", gap: 6, maxHeight: 160, overflowY: "auto" },
  time: { minHeight: 38, borderRadius: 10, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", opacity: { default: 1, ":disabled": 0.4 } },
  timeOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
});
