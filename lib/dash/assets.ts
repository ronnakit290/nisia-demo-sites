/** Images that really exist in public/. A missing image is simply not rendered. */
import manifest from "./assets.json";
import type { SiteId } from "../sites";

const base = process.env.PAGES_BASE_PATH_PUBLIC ?? "";
const images = manifest.images as Record<string, string[]>;
const logos = manifest.logos as string[];

/** URL of a generated picture by file name without extension, or null. */
export function image(site: SiteId, name: string): string | null {
  const file = images[site]?.find((f) => f.replace(/\.[a-z]+$/i, "") === name);
  return file ? `${base}/dash/${site}/${file}` : null;
}

/** Pictures other than the page head and empty state, for listings and menus. */
export const pictures = (site: SiteId) =>
  (images[site] ?? []).filter((f) => !/^(dashboard-|banner)/.test(f)).map((f) => `${base}/dash/${site}/${f}`);

/** The business logo, preferring a mark or icon file over a wide wordmark. */
export function logo(site: SiteId, kind: "mark" | "favicon" = "mark"): string | null {
  const mine = logos.filter((f) => f.startsWith(site));
  const found = mine.find((f) => f.includes(kind)) ?? mine.find((f) => kind === "mark" && !f.includes("favicon"));
  return found ? `${base}/logos/${found}` : null;
}
