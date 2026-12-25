/** Images that really exist in public/. A missing image is simply not rendered. */
import manifest from "./assets.json";
import type { SiteId } from "../sites";

const base = process.env.PAGES_BASE_PATH_PUBLIC ?? "";
const images = manifest.images as Record<string, string[]>;
const logos = manifest.logos as Record<string, string[]>;

/** URL of a generated picture by file name without extension, or null. */
export function image(site: SiteId, name: string): string | null {
  const file = images[site]?.find((f) => f.replace(/\.[a-z]+$/i, "") === name);
  return file ? `${base}/dash/${site}/${file}` : null;
}

/** Pictures other than the page head and empty state, for listings and menus. */
export const pictures = (site: SiteId) =>
  (images[site] ?? []).filter((f) => !/^(dashboard-|banner)/.test(f)).map((f) => `${base}/dash/${site}/${f}`);

const mark = (site: SiteId, file: string) => (logos[site]?.includes(file) ? `${base}/logos/${site}/${file}` : null);

/** The business logo on its white plate, or null. */
export const logo = (site: SiteId) => mark(site, "icon-192.png");

/** Favicon and touch icon of one business, for page metadata. */
export function icons(site: SiteId) {
  const ico = mark(site, "favicon.ico"), png = mark(site, "favicon-32.png"), touch = mark(site, "icon-180.png");
  return ico && png && touch ? { icon: [{ url: ico, sizes: "48x48" }, { url: png, sizes: "32x32", type: "image/png" }], apple: touch } : undefined;
}
