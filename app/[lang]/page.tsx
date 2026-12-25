import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { Globe, LayoutDashboard } from "lucide-react";
import { LANGS, LANG_LABEL, asLang, l } from "@/lib/i18n";
import { pageMetadata, pathOf, BASE_URL } from "@/lib/seo";
import { SITES } from "@/lib/sites";
import { JsonLd } from "@/components/JsonLd";

const T = {
  site: l("ดูเว็บไซต์", "View website", "查看网站"), dash: l("ดูแดชบอร์ด", "View dashboard", "查看后台"),
  title: l("เว็บตัวอย่าง 7 ธุรกิจ | Nisia Studio", "7 demo business websites | Nisia Studio", "7 个行业示例网站 | Nisia Studio"),
  h1: l("เว็บตัวอย่างสำหรับ 7 ธุรกิจ", "Demo websites for 7 businesses", "7 个行业示例网站"),
  desc: l("ตัวอย่างเว็บไซต์ 3 ภาษา ชื่อธุรกิจและข้อมูลทั้งหมดเป็นของสมมติ", "Three-language sample websites. All business names and data are fictional.", "三语示例网站，所有商家名称与数据均为虚构。"),
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return pageMetadata((await params).lang, [], T.title, T.desc);
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  return (
    <main {...stylex.props(s.main)}>
      <JsonLd data={{ "@type": "ItemList", itemListElement: SITES.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name[lang], url: BASE_URL + pathOf(lang, x.id) })) }} />
      <div {...stylex.props(s.wrap)}>
        <div {...stylex.props(s.langs)}>
          {LANGS.map((x) => <Link key={x} href={pathOf(x)} hrefLang={x} {...stylex.props(s.lang, x === lang && s.on)}>{LANG_LABEL[x]}</Link>)}
        </div>
        <h1 className="rise">{T.h1[lang]}</h1>
        <p {...stylex.props(s.desc)}>{T.desc[lang]}</p>
        <div {...stylex.props(s.grid)}>
          {SITES.map((x, i) => (
            <div key={x.id} className="rise" style={{ animationDelay: `${i * 70}ms` }}>
              <article {...stylex.props(s.card)}>
                <span {...stylex.props(s.swatch(`linear-gradient(135deg, ${x.colors.brand}, ${x.colors.accent})`))} />
                <small>{x.category[lang]}</small>
                <strong>{x.name[lang]}</strong>
                <span {...stylex.props(s.sum)}>{x.summary[lang]}</span>
                <span {...stylex.props(s.actions)}>
                  <Link href={pathOf(lang, x.id)} {...stylex.props(s.action)}><Globe size={16} aria-hidden />{T.site[lang]}</Link>
                  <Link href={pathOf(lang, x.id, "dashboard")} {...stylex.props(s.action, s.on)}><LayoutDashboard size={16} aria-hidden />{T.dash[lang]}</Link>
                </span>
              </article>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

const s = stylex.create({
  main: { backgroundColor: "var(--bg)", color: "var(--ink)", minHeight: "100dvh", padding: 20 },
  wrap: { maxWidth: 1120, marginInline: "auto", paddingBlock: 24 },
  langs: { display: "flex", justifyContent: "flex-end", gap: 4, marginBottom: 20 },
  lang: { paddingBlock: 6, paddingInline: 12, borderRadius: 99 },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  desc: { color: "var(--muted)", marginBottom: 28 },
  grid: { display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" },
  card: { display: "flex", flexDirection: "column", gap: 6, height: "100%", padding: 16, borderRadius: 20, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", transform: { default: "none", ":hover": "translateY(-4px)" }, transition: "transform 200ms" },
  swatch: (bg: string) => ({ height: 110, borderRadius: 14, backgroundImage: bg }),
  actions: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: "auto", paddingTop: 8 },
  action: { display: "inline-flex", alignItems: "center", gap: 6, minHeight: 40, paddingInline: 14, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", fontSize: 14, fontWeight: 600 },
  sum: { color: "var(--muted)", fontSize: 14 },
});
