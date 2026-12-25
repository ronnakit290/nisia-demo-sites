/** CSV export and import of module records. */
import { addDays } from "../datetime";
import type { Lang } from "../i18n";
import { num, text, type Module, type Row, type Value } from "./types";

const cell = (s: string) => {
  // A leading = + - @ would run as a formula in a spreadsheet.
  const safe = /^[=+\-@\t\r]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s) ? `'${s}` : s;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

export const toCsv = (m: Module, rows: Row[], lang: Lang) => [
  m.fields.map((x) => cell(x.label[lang])),
  ...rows.map((r) => m.fields.map((x) => cell(text(r.v[x.key], lang)))),
].map((r) => r.join(",")).join("\r\n");

export function parseCsv(source: string): string[][] {
  const rows: string[][] = [[""]];
  let quoted = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i], row = rows[rows.length - 1];
    if (quoted) {
      if (c === '"' && source[i + 1] === '"') { row[row.length - 1] += '"'; i++; }
      else if (c === '"') quoted = false;
      else row[row.length - 1] += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push("");
    else if (c === "\n") rows.push([""]);
    else if (c !== "\r") row[row.length - 1] += c;
  }
  return rows.filter((r) => r.some((x) => x.trim()));
}

export type Imported = { values: Record<string, Value>[]; errors: { line: number; field: string }[] };

/** The first line is the header. Columns follow the module's field order. */
export function readImport(m: Module, source: string): Imported {
  const [, ...body] = parseCsv(source.replace(/^\uFEFF/, ""));
  const result: Imported = { values: [], errors: [] };
  body.forEach((row, i) => {
    const before = result.errors.length;
    const v: Record<string, Value> = {};
    m.fields.forEach((x, j) => {
      const raw = (row[j] ?? "").trim();
      const option = x.type === "select" ? x.options?.find((o) => [o.th, o.en, o.zh].includes(raw)) : undefined;
      const good = raw && (x.type === "number" || x.type === "money" ? Number.isFinite(Number(raw)) && num(raw) >= 0
        : x.type === "date" ? /^\d{4}-\d\d-\d\d$/.test(raw) && addDays(raw, 0) === raw : x.type === "select" ? Boolean(option) : true);
      if (good) v[x.key] = option ?? raw;
      else result.errors.push({ line: i + 2, field: x.key });
    });
    if (result.errors.length === before) result.values.push(v);
  });
  return result;
}
