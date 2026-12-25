import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard } from "lucide-react";
import { LANGS, LANG_LABEL, l, type Lang } from "@/lib/i18n";
import { pathOf } from "@/lib/seo";
import type { SiteId } from "@/lib/sites";

const DASH = l("แดชบอร์ดหลังบ้าน", "Back-office dashboard", "后台看板");
const ALL = l("เว็บตัวอย่างทั้งหมด", "All demos", "全部示例");

/** Small in-page controls for landing pages (no navbar): back to all demos and language. */
export function LandingControls({ lang, site }: { lang: Lang; site: SiteId }) {
  return (
    <div {...stylex.props(s.row)}>
      <Link href={pathOf(lang)} {...stylex.props(s.chip, s.back)}>
        <ArrowLeft size={16} aria-hidden />
        {ALL[lang]}
      </Link>
      <Link href={pathOf(lang, site, "dashboard")} {...stylex.props(s.chip, s.back, s.dash)}>
        <LayoutDashboard size={16} aria-hidden />
        {DASH[lang]}
      </Link>
      <div {...stylex.props(s.chip)}>
        {LANGS.map((x) => (
          <Link key={x} href={pathOf(x, site)} hrefLang={x} {...stylex.props(s.lang, x === lang && s.on)}>
            {LANG_LABEL[x]}
          </Link>
        ))}
      </div>
    </div>
  );
}

const s = stylex.create({
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, paddingBlock: 10, paddingInline: 16 },
  chip: { display: "flex", alignItems: "center", gap: 2, padding: 3, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", fontSize: 13 },
  back: { gap: 6, paddingBlock: 8, paddingInline: 12 },
  dash: { backgroundColor: "var(--brand)", color: "var(--brandInk)", marginInlineEnd: "auto" },
  lang: { whiteSpace: "nowrap", paddingBlock: 6, paddingInline: 10, borderRadius: 999 },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
});
