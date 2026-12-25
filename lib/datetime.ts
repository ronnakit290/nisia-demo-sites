import type { Lang } from "./i18n";

/** Values are ISO-like local strings: "2026-12-25", "14:30", "2026-12-25T14:30". */
export type DateTimeType = "date" | "time" | "datetime";

export const pad = (n: number) => String(n).padStart(2, "0");
export const toISODate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseISODate = (s: string) => {
  const [y, m, d] = s.slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const addDays = (s: string, n: number) => {
  const d = parseISODate(s);
  d.setDate(d.getDate() + n);
  return toISODate(d);
};
export const daysBetween = (a: string, b: string) =>
  Math.round((parseISODate(b).getTime() - parseISODate(a).getTime()) / 86_400_000);

export const DEFAULT_FORMAT: Record<DateTimeType, Record<Lang, string>> = {
  date: { th: "วว/ดด/ปปปป", en: "DD MMM YYYY", zh: "YYYY-MM-DD" },
  time: { th: "ชช:นน", en: "HH:mm", zh: "HH:mm" },
  datetime: { th: "วว/ดด/ปปปป ชช:นน", en: "DD MMM YYYY HH:mm", zh: "YYYY-MM-DD HH:mm" },
};

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Tokens: DD MM MMM YYYY HH mm, or Thai วว ดด ปปปป (Buddhist era) ชช นน. */
export function formatDateTime(value: string, format: string): string {
  if (!value) return "";
  const [datePart, timePart] = value.includes("T") ? value.split("T") : value.includes("-") ? [value, ""] : ["", value];
  const [y = "", m = "", d = ""] = datePart.split("-");
  const [hh = "", mm = ""] = timePart.split(":");
  const map: Record<string, string> = {
    YYYY: y, MMM: m ? MONTHS_EN[Number(m) - 1] : "", MM: m, DD: d, HH: hh, mm,
    "ปปปป": y ? String(Number(y) + 543) : "", "ดด": m, "วว": d, "ชช": hh, "นน": mm,
  };
  return format.replace(/YYYY|MMM|MM|DD|HH|mm|ปปปป|ดด|วว|ชช|นน/g, (t) => map[t]);
}
