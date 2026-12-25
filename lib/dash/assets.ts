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

/** Pictures shared by more than one item (from the design manifest). */
const SHARED: Record<string, string> = {
  "ind-01": "prj-1-conveyor", "ind-02": "prj-1-conveyor", "ind-03": "prj-1-conveyor", "ind-04": "prj-2-cooling", "ind-05": "prj-3-dust",
  "ind-06": "cat-electrical-plc", "ind-07": "cat-electrical-plc", "ind-08": "cat-electrical-plc", "ind-09": "cat-electrical-plc", "ind-10": "cat-electrical-plc",
  "gl-02": "rs-04", "gl-03": "rs-07", "gl-06": "rs-10", "gl-07": "rs-05",
};

/** Picture of one catalogue item, room, listing or dish, by its content id. */
export function itemImage(site: SiteId, id: string): string | null {
  const key = SHARED[id] ?? id;
  const file = images[site]?.find((f) => f.startsWith(`${key}-`) || f === `room-${key}.webp` || f === `${key}.webp`);
  return file ? `${base}/dash/${site}/${file}` : null;
}

/** Dashboard rows carry free names only, so the picture follows the kind of thing named. */
const KINDS: Partial<Record<SiteId, [RegExp, string][]>> = {
  property: [[/condo/i, "sp-102"], [/town ?(home|house)/i, "sp-103"], [/land plot|\bplot\b/i, "sp-104"], [/pool/i, "sp-110"], [/house|home|villa/i, "sp-101"]],
  florist: [[/wreath/i, "fl-01"], [/bouquet/i, "fl-04"], [/basket/i, "fl-07"], [/orchid|vase/i, "fl-08"], [/garland/i, "fl-09"], [/stand/i, "fl-10"], [/rose/i, "fl-04"]],
  restaurant: [[/tom ?yum/i, "rs-09"], [/massaman/i, "rs-08"], [/curry/i, "rs-07"], [/pad ?thai/i, "rs-06"], [/fish|bass/i, "rs-04"], [/prawn|shrimp/i, "rs-05"], [/mango/i, "rs-10"], [/tea/i, "rs-12"], [/salad/i, "rs-03"]],
  hotel: [[/family/i, "cedar-pavilion"], [/king/i, "ridge-loft"], [/garden/i, "mist-canopy"], [/double|twin/i, "river-veranda"]],
};

/** Picture for a record described by `text`; the business banner when nothing matches. */
export function namedImage(site: SiteId, text: string): string | null {
  const hit = KINDS[site]?.find(([re]) => re.test(text));
  return (hit && itemImage(site, hit[1])) || image(site, "banner");
}

const mark = (site: SiteId, file: string) => (logos[site]?.includes(file) ? `${base}/logos/${site}/${file}` : null);

/** The business logo on its white plate, or null. */
export const logo = (site: SiteId) => mark(site, "icon-192.png");

/** Favicon and touch icon of one business, for page metadata. */
export function icons(site: SiteId) {
  const ico = mark(site, "favicon.ico"), png = mark(site, "favicon-32.png"), touch = mark(site, "icon-180.png");
  return ico && png && touch ? { icon: [{ url: ico, sizes: "48x48" }, { url: png, sizes: "32x32", type: "image/png" }], apple: touch } : undefined;
}
