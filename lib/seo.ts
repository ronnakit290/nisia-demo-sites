import type { Metadata } from "next";
import { HTML_LANG, LANGS, asLang, type L, type Lang } from "./i18n";
import { getSite, type SiteId } from "./sites";
import { icons } from "./dash/assets";

export const BASE_URL = process.env.SITE_URL ?? "http://localhost:3000";
export const pathOf = (lang: Lang, ...parts: string[]) => "/" + [lang, ...parts].filter(Boolean).join("/") + "/";

export function pageMetadata(langParam: string, parts: string[], title: L, description: L): Metadata {
  const lang = asLang(langParam);
  const url = pathOf(lang, ...parts);
  return {
    title: title[lang],
    description: description[lang],
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(LANGS.map((x) => [HTML_LANG[x], pathOf(x, ...parts)])), "x-default": pathOf("th", ...parts) },
    },
    openGraph: { title: title[lang], description: description[lang], url, type: "website", locale: HTML_LANG[lang] },
  };
}

export function siteMetadata(langParam: string, id: SiteId, page = "", title?: L): Metadata {
  const s = getSite(id);
  const t: L = {
    th: `${title ? title.th + " | " : ""}${s.name.th} (ตัวอย่าง)`,
    en: `${title ? title.en + " | " : ""}${s.name.en} (Demo)`,
    zh: `${title ? title.zh + " | " : ""}${s.name.zh}（示例）`,
  };
  return { ...pageMetadata(langParam, [id, page], t, s.summary), icons: icons(id) };
}

export const sitemapPaths = (sites: { id: string; pages: string[] }[]) =>
  LANGS.flatMap((lang) => [pathOf(lang), ...sites.flatMap((s) => s.pages.map((p) => pathOf(lang, s.id, p)))]);
