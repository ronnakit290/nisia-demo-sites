import { describe, expect, test } from "bun:test";
import { LANGS } from "@/lib/i18n";
import { CANONICAL_ELSEWHERE, pathOf, siteMetadata, sitemapPaths } from "@/lib/seo";
import { RESTAURANT_PAGES, SITES } from "@/lib/sites";

describe("sitemapPaths", () => {
  const paths = sitemapPaths(SITES);
  const listed = SITES.filter((s) => !CANONICAL_ELSEWHERE[s.id]);

  test("includes expected total unique paths across all 3 languages and all sites", () => {
    const expectedCount = LANGS.length * (1 + listed.reduce((sum, s) => sum + s.pages.length, 0));
    expect(paths.length).toBe(expectedCount);
    expect(new Set(paths).size).toBe(expectedCount);
  });

  test("covers hub pages and every site with its own canonical in TH, EN, and ZH", () => {
    for (const lang of LANGS) {
      expect(paths).toContain(`/${lang}/`);
      for (const site of listed) {
        expect(paths).toContain(pathOf(lang, site.id));
      }
    }
  });

  test("covers all 6 restaurant pages in TH, EN, and ZH", () => {
    expect(RESTAURANT_PAGES).toEqual(["", "menu", "about", "gallery", "reserve", "contact"]);
    for (const lang of LANGS) {
      for (const page of RESTAURANT_PAGES) {
        const expected = page ? `/${lang}/restaurant/${page}/` : `/${lang}/restaurant/`;
        expect(paths).toContain(expected);
      }
    }
  });

  test("produces normalized absolute paths with a trailing slash (static export) and no double slashes", () => {
    for (const p of paths) {
      expect(p.startsWith("/")).toBe(true);
      expect(p.includes("//")).toBe(false);
      expect(p.endsWith("/")).toBe(true);
    }
  });
});

describe("property canonical", () => {
  test("points to the real site, with no hreflang and no sitemap entry", () => {
    const real = { th: "https://app-property.nisiastudio.com/", en: "https://app-property.nisiastudio.com/en", zh: "https://app-property.nisiastudio.com/zh" };
    for (const lang of LANGS) {
      expect(siteMetadata(lang, "property").alternates).toEqual({ canonical: real[lang] });
      expect(sitemapPaths(SITES)).not.toContain(pathOf(lang, "property"));
      expect(siteMetadata(lang, "hotel").alternates?.canonical).toBe(pathOf(lang, "hotel"));
    }
  });
});
