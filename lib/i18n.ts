export const LANGS = ["th", "en", "zh"] as const;
export type Lang = (typeof LANGS)[number];
/** Every visible string must have all three languages. */
export type L = { th: string; en: string; zh: string };

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);
export const asLang = (v: string): Lang => (isLang(v) ? v : "th");
export const HTML_LANG: Record<Lang, string> = { th: "th", en: "en", zh: "zh-CN" };
export const LANG_LABEL: Record<Lang, string> = { th: "ไทย", en: "EN", zh: "中文" };
export const l = (th: string, en: string, zh: string): L => ({ th, en, zh });

export function money(value: number, lang: Lang): string {
  const n = new Intl.NumberFormat("en-US").format(value);
  return lang === "th" ? `${n} บาท` : lang === "zh" ? `${n} 泰铢` : `THB ${n}`;
}
