"use client";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { createContext, useContext } from "react";
import { ArrowLeft, RotateCcw, type LucideIcon } from "lucide-react";
import { ask } from "@/components/Confirm";
import { LANGS, LANG_LABEL, l, type Lang } from "@/lib/i18n";
import { pathOf } from "@/lib/seo";
import { getSite, type SiteId } from "@/lib/sites";

const T = {
  demo: l("เดโมแดชบอร์ด: ข้อมูลสมมติทั้งหมด บันทึกไว้ในเบราว์เซอร์นี้เท่านั้น", "Demo dashboard: all data is fictional and stays in this browser.", "演示后台：数据均为虚构，仅保存在本浏览器。"),
  back: l("หน้าเว็บ", "Website", "返回网站"), reset: l("รีเซ็ตเดโม", "Reset demo", "重置演示"), sections: l("ส่วนงาน", "Sections", "功能分区"),
  loading: l("กำลังโหลดข้อมูลตัวอย่าง", "Loading sample data", "正在加载示例数据"),
};

export type DashTab = { id: string; label: string; icon: LucideIcon; badge?: number };

/** True when a dashboard is shown as one screen inside the business dashboard. */
export const Embedded = createContext(false);

/**
 * Frame of every dashboard: theme, title bar, language, reset, demo notice and internal menu.
 * `menu="side"` is a rail on desktop, `menu="top"` a tab row. Both scroll sideways on phones.
 */
export function DashFrame({ lang, site, title, tabs, tab, onTab, onReset, ready, menu = "top", children }: {
  lang: Lang; site: SiteId; title: string; tabs: DashTab[]; tab: string; onTab: (id: string) => void; onReset: () => void;
  ready: boolean; menu?: "side" | "top"; children: React.ReactNode;
}) {
  const s = getSite(site);
  const embedded = useContext(Embedded);
  if (embedded) return (
    <div {...stylex.props(st.inner)}>
      <nav aria-label={T.sections[lang]} {...stylex.props(st.tabs)}>
        {tabs.map((t) => (
          <button key={t.id} type="button" aria-current={t.id === tab ? "page" : undefined} onClick={() => onTab(t.id)} {...stylex.props(st.tab, t.id === tab && st.on)}>
            <t.icon size={18} aria-hidden />{t.label}
            {!!t.badge && <span {...stylex.props(st.badge)}>{t.badge}</span>}
          </button>
        ))}
        <button type="button" onClick={() => ask({ title: T.reset[lang], danger: true, run: onReset })} {...stylex.props(st.tab)}><RotateCcw size={16} aria-hidden />{T.reset[lang]}</button>
      </nav>
      <div key={tab} {...stylex.props(st.main)}>{ready ? children : <p role="status">{T.loading[lang]}</p>}</div>
    </div>
  );
  return (
    <div {...stylex.props(st.root)}>
      <style>{`:root{${Object.entries(s.colors).map(([k, v]) => `--${k}:${v}`).join(";")}}`}</style>
      <div {...stylex.props(st.head)}>
        <Link href={pathOf(lang, site)} {...stylex.props(st.chip)}><ArrowLeft size={16} aria-hidden />{T.back[lang]}</Link>
        <div {...stylex.props(st.titles)}>
          <h1 {...stylex.props(st.h1)}>{title}</h1>
          <span {...stylex.props(st.sub)}>{s.name[lang]}</span>
        </div>
        <button type="button" onClick={onReset} {...stylex.props(st.chip)}><RotateCcw size={16} aria-hidden />{T.reset[lang]}</button>
        <div {...stylex.props(st.langs)}>
          {LANGS.map((x) => <Link key={x} href={pathOf(x, site, "dashboard")} hrefLang={x} {...stylex.props(st.lang, x === lang && st.on)}>{LANG_LABEL[x]}</Link>)}
        </div>
      </div>
      <p {...stylex.props(st.demo)}>{T.demo[lang]}</p>
      <div {...stylex.props(st.body, menu === "side" && st.bodySide)}>
        <nav aria-label={T.sections[lang]} {...stylex.props(st.tabs, menu === "side" && st.tabsSide)}>
          {tabs.map((t) => (
            <button key={t.id} type="button" aria-current={t.id === tab ? "page" : undefined} onClick={() => onTab(t.id)} {...stylex.props(st.tab, t.id === tab && st.on)}>
              <t.icon size={18} aria-hidden />{t.label}
              {!!t.badge && <span {...stylex.props(st.badge)}>{t.badge}</span>}
            </button>
          ))}
        </nav>
        <main key={tab} {...stylex.props(st.main)}>
          {ready ? children : <p role="status">{T.loading[lang]}</p>}
        </main>
      </div>
    </div>
  );
}

const wide = "@media (min-width: 900px)";
const st = stylex.create({
  root: { backgroundColor: "var(--bg)", color: "var(--ink)", minHeight: "100dvh" },
  head: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, paddingBlock: 12, paddingInline: 16, backgroundColor: "var(--surface)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  titles: { display: "flex", flexDirection: "column", marginInlineEnd: "auto", minWidth: 0 },
  h1: { fontSize: 18 },
  sub: { fontSize: 13, color: "var(--muted)" },
  chip: { display: "inline-flex", alignItems: "center", gap: 6, minHeight: 36, paddingInline: 12, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "transparent", fontSize: 13 },
  langs: { display: "flex", gap: 2 },
  lang: { whiteSpace: "nowrap", fontSize: 13, paddingBlock: 6, paddingInline: 10, borderRadius: 999 },
  on: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  demo: { fontSize: 12, textAlign: "center", paddingBlock: 4, paddingInline: 16, backgroundColor: "var(--accent)", color: "#111" },
  body: { maxWidth: 1360, marginInline: "auto", padding: { default: 12, [wide]: 20 }, display: "grid", gap: 16, gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start" },
  bodySide: { gridTemplateColumns: { default: "minmax(0, 1fr)", [wide]: "200px minmax(0, 1fr)" }, alignItems: "start" },
  tabs: { display: "flex", gap: 6, overflowX: "auto", paddingBlock: 2 },
  tabsSide: { flexDirection: { default: "row", [wide]: "column" }, position: { default: "static", [wide]: "sticky" }, top: 16 },
  tab: { display: "inline-flex", alignItems: "center", gap: 8, flexShrink: 0, minHeight: 42, paddingInline: 14, borderRadius: 12, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", fontSize: 14, fontWeight: 600, transition: "background-color 200ms, transform 150ms", transform: { default: "none", ":active": "scale(0.96)" } },
  inner: { display: "grid", gap: 16, gridTemplateColumns: "minmax(0, 1fr)", minWidth: 0 },
  badge: { minWidth: 20, paddingInline: 5, borderRadius: 99, fontSize: 12, lineHeight: "20px", backgroundColor: "var(--accent)", color: "#111", marginInlineStart: "auto" },
  main: { minWidth: 0, display: "grid", gap: 16, gridTemplateColumns: "minmax(0, 1fr)", alignContent: "start", animation: "rise 320ms both" },
});
