/** One identity per business: colours, type, corner radius and menu placement. */
import type { SiteId } from "../sites";

export type NavKind = "side" | "top" | "rail";
type Palette = { bg: string; surface: string; ink: string; muted: string; line: string; brand: string; brandInk: string; accent: string; navBg: string; navInk: string };
export type Theme = { nav: NavKind; dark: boolean; base: Palette; alt: Partial<Palette>; font: string; head: string; radius: number; radiusSm: number };

const NOTO = '"Noto Sans Thai", "PingFang SC", "Noto Sans SC", system-ui, sans-serif';
const font = (v: string) => `var(${v}), ${NOTO}`;
const darkAlt = (bg: string, surface: string, ink: string, muted: string, line: string) => ({ bg, surface, ink, muted, line });
const lightAlt = { bg: "#f4f5f7", surface: "#ffffff", ink: "#161b22", muted: "#5d6773", line: "#dfe3e9" };

export const THEMES: Record<SiteId, Theme> = {
  industrial: {
    nav: "side", dark: true, font: font("--f-plex"), head: font("--f-plex"), radius: 4, radiusSm: 3,
    base: { bg: "#0f1318", surface: "#181e26", ink: "#e9eef4", muted: "#98a5b5", line: "#2a343f", brand: "#ff7a1a", brandInk: "#14100c", accent: "#ffc21a", navBg: "#12171d", navInk: "#e9eef4" },
    alt: lightAlt,
  },
  clinic: {
    nav: "top", dark: false, font: NOTO, head: NOTO, radius: 22, radiusSm: 14,
    base: { bg: "#eef8f6", surface: "#ffffff", ink: "#12332f", muted: "#55746e", line: "#d9ebe7", brand: "#0b7f70", brandInk: "#ffffff", accent: "#ff9c7a", navBg: "#ffffff", navInk: "#12332f" },
    alt: { ...darkAlt("#0d1a18", "#152724", "#e6f4f1", "#93b3ac", "#27403b"), navBg: "#152724", navInk: "#e6f4f1" },
  },
  services: {
    nav: "side", dark: false, font: font("--f-sarabun"), head: font("--f-serif"), radius: 6, radiusSm: 6,
    base: { bg: "#f6f5fb", surface: "#ffffff", ink: "#1b1840", muted: "#615e80", line: "#e4e1f2", brand: "#5b3fd0", brandInk: "#ffffff", accent: "#ffb454", navBg: "#1b1840", navInk: "#f1efff" },
    alt: darkAlt("#100e24", "#1b1836", "#eeecff", "#a5a1c8", "#302c56"),
  },
  hotel: {
    nav: "side", dark: false, font: NOTO, head: font("--f-serif"), radius: 10, radiusSm: 8,
    base: { bg: "#f4f1ea", surface: "#ffffff", ink: "#14213d", muted: "#6b675e", line: "#e5dfd0", brand: "#c9a24a", brandInk: "#14213d", accent: "#c9a24a", navBg: "#14213d", navInk: "#f4f1ea" },
    alt: darkAlt("#0b1020", "#151d34", "#f1ede2", "#a9a79c", "#2b3553"),
  },
  property: {
    nav: "top", dark: false, font: font("--f-prompt"), head: font("--f-prompt"), radius: 4, radiusSm: 4,
    base: { bg: "#f2eeea", surface: "#ffffff", ink: "#2a2522", muted: "#6f655d", line: "#e6dfd8", brand: "#a84d29", brandInk: "#ffffff", accent: "#2a2522", navBg: "#ffffff", navInk: "#2a2522" },
    alt: { ...darkAlt("#17130f", "#231e1a", "#f3ede7", "#ad9f93", "#3a322b"), accent: "#4a3d33", navBg: "#231e1a", navInk: "#f3ede7" },
  },
  florist: {
    nav: "top", dark: false, font: font("--f-sarabun"), head: font("--f-serif"), radius: 24, radiusSm: 16,
    base: { bg: "#fdf3f2", surface: "#ffffff", ink: "#4a2c3a", muted: "#80606c", line: "#f3dcdc", brand: "#b84a66", brandInk: "#ffffff", accent: "#7fa88a", navBg: "#ffffff", navInk: "#4a2c3a" },
    alt: { ...darkAlt("#1d1217", "#2a1b22", "#fbeaee", "#bd9ba6", "#452d38"), navBg: "#2a1b22", navInk: "#fbeaee" },
  },
  restaurant: {
    nav: "rail", dark: true, font: font("--f-prompt"), head: font("--f-prompt"), radius: 16, radiusSm: 12,
    base: { bg: "#17130f", surface: "#221c16", ink: "#f6eee3", muted: "#ae9d87", line: "#372d23", brand: "#d9301f", brandInk: "#ffffff", accent: "#ffc247", navBg: "#100d0a", navInk: "#f6eee3" },
    alt: { ...lightAlt, accent: "#8a5a00" },
  },
};

/** Status colours mean the same in every business; only light and dark differ. */
const STATUS = {
  light: { ok: "#0b6b42", warn: "#8a5200", bad: "#b3261e", info: "#1b55c4", idle: "#565f6e" },
  dark: { ok: "#5ee09a", warn: "#ffc65c", bad: "#ff8a80", info: "#8ab4ff", idle: "#b3bcc9" },
};

export function themeCss(site: SiteId, switched: boolean): string {
  const th = THEMES[site];
  const dark = th.dark !== switched;
  const vars = {
    ...th.base, ...(switched ? th.alt : {}), ...STATUS[dark ? "dark" : "light"],
    font: th.font, "head-font": th.head, radius: `${th.radius}px`, "radius-sm": `${th.radiusSm}px`,
  };
  return `:root{color-scheme:${dark ? "dark" : "light"};${Object.entries(vars).map(([k, v]) => `--${k}:${v}`).join(";")}}body{background:var(--bg);font-family:var(--font)}h1,h2,h3{font-family:var(--head-font)}`;
}
