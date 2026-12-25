/** Data model of the business dashboards: every module is a list of records with a status flow. */
import { addDays } from "../datetime";
import { l, type L, type Lang } from "../i18n";

/** "ไทย|English|中文" */
export const t = (s: string): L => { const [th, en, zh] = s.split("|"); return l(th, en, zh); };

export type Value = string | L;
export type Tone = "good" | "warn" | "bad" | "info" | "plain";
export type FieldType = "text" | "number" | "money" | "date" | "select" | "ref";
export type Field = { key: string; label: L; type: FieldType; options?: L[]; ref?: string };
export type Status = { label: L; tone: Tone };
export type Row = { id: string; s: number; v: Record<string, Value> };
export type Rows = Record<string, Row[]>;
export type RowAction = { id: string; label: L; when?: (row: Row) => boolean; run: (rows: Rows, row: Row) => Rows };
export type Computed = { label: L; money?: boolean; value: (row: Row, rows: Rows) => number };
export type Module = {
  id: string; group: "core" | "addon"; icon: string; title: L; desc: L;
  fields: Field[]; statuses: Status[]; seed: Row[];
  actions?: RowAction[]; computed?: Computed[];
  /** Runs when a record moves to a new status (for example: goods received adds stock). */
  onStatus?: (rows: Rows, row: Row) => Rows;
  calendar?: boolean;
  /** Status follows the values (stock level), so there is no manual "next status" button. */
  auto?: (v: Record<string, Value>) => number;
};
export type Role = { id: string; label: L; modules: string[] | "*" };
export type Business = { modules: Module[]; roles: Role[]; footer: string[] };

/** Field shorthand: "key:type:ไทย|EN|中文" */
export const f = (spec: string, extra: Partial<Field> = {}): Field => {
  const [key, type, label] = spec.split(":");
  return { key, type: type as FieldType, label: t(label), ...extra };
};
export const statuses = (...specs: [string, Tone][]): Status[] => specs.map(([s, tone]) => ({ label: t(s), tone }));

/** Seed rows: [statusIndex, ...one value per field]. Strings with "|" are trilingual, "@3" is today+3. */
export function mod(def: Omit<Module, "seed"> & { seed: [number, ...string[]][] }): Module {
  return {
    ...def,
    seed: def.seed.map(([s, ...values], i) => ({
      id: `${def.id}-${i + 1}`, s,
      v: Object.fromEntries(def.fields.map((x, j) => [x.key, values[j].includes("|") ? t(values[j]) : values[j]])),
    })),
  };
}

export const text = (v: Value | undefined, lang: Lang) => (v === undefined ? "" : typeof v === "string" ? v : v[lang]);
export const num = (v: Value | undefined) => Number(typeof v === "string" ? v : 0) || 0;
export const same = (a: Value | undefined, b: Value | undefined) => text(a, "en") === text(b, "en");

export function seedRows(modules: Module[], today: string): Rows {
  return Object.fromEntries(modules.map((m) => [m.id, m.seed.map((r) => ({
    ...r,
    v: Object.fromEntries(Object.entries(r.v).map(([k, v]) => [k, typeof v === "string" && v.startsWith("@") ? addDays(today, Number(v.slice(1))) : v])),
  }))]));
}

export const patchRow = (rows: Rows, moduleId: string, id: string, fn: (r: Row) => Row): Rows =>
  ({ ...rows, [moduleId]: (rows[moduleId] ?? []).map((r) => (r.id === id ? fn(r) : r)) });

export function addRow(rows: Rows, moduleId: string, v: Record<string, Value>, s = 0): Rows {
  const list = rows[moduleId] ?? [];
  let n = list.length + 1;
  while (list.some((r) => r.id === `${moduleId}-${n}`)) n++;
  return { ...rows, [moduleId]: [{ id: `${moduleId}-${n}`, s, v }, ...list] };
}

/** Move a record one step along its status flow. The last status stays. */
export function advance(rows: Rows, m: Module, id: string): Rows {
  const row = (rows[m.id] ?? []).find((r) => r.id === id);
  if (!row || row.s >= m.statuses.length - 1) return rows;
  const next = { ...row, s: row.s + 1 };
  const moved = patchRow(rows, m.id, id, () => next);
  return m.onStatus ? m.onStatus(moved, next) : moved;
}

/** The value other records use to point at this one. */
const refKey = (r: Row) => r.v.name ?? r.v.no;

/** Save new values. Renaming a record also renames the references to it. */
export function editRow(rows: Rows, modules: Module[], moduleId: string, id: string, v: Record<string, Value>): Rows {
  const m = modules.find((x) => x.id === moduleId)!;
  const old = (rows[moduleId] ?? []).find((r) => r.id === id);
  if (!old) return rows;
  let next = patchRow(rows, moduleId, id, (r) => ({ ...r, v, s: m.auto ? m.auto(v) : r.s }));
  const from = refKey(old);
  const to = v.name ?? v.no;
  if (from === undefined || to === undefined || same(from, to) || next[moduleId].some((r) => same(refKey(r), from))) return next;
  for (const other of modules) {
    for (const field of other.fields.filter((x) => x.ref === moduleId)) {
      next = { ...next, [other.id]: (next[other.id] ?? []).map((r) => (same(r.v[field.key], from) ? { ...r, v: { ...r.v, [field.key]: to } } : r)) };
    }
  }
  return next;
}

export const removeRow = (rows: Rows, moduleId: string, id: string): Rows =>
  ({ ...rows, [moduleId]: (rows[moduleId] ?? []).filter((r) => r.id !== id) });

/** Level monthly instalment. A rate of 0 splits the amount evenly. */
export function monthly(amount: number, yearlyRate: number, years: number): number {
  const n = Math.round(years * 12);
  const r = yearlyRate / 1200;
  if (n <= 0) return 0;
  return Math.round(r ? (amount * r) / (1 - (1 + r) ** -n) : amount / n);
}
