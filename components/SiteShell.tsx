import * as stylex from "@stylexjs/stylex";
import type { Lang } from "@/lib/i18n";
import { l } from "@/lib/i18n";
import { getSite, type SiteId } from "@/lib/sites";
import { logo } from "@/lib/dash/assets";
import { Header, type NavItem } from "./Header";
import { FooterMenu } from "./FooterMenu";
import { LandingControls } from "./LandingControls";

const T = {
  demo: l("เว็บตัวอย่าง: ธุรกิจ ราคา และข้อมูลเป็นของสมมติ ฟอร์มไม่ส่งข้อมูลจริง", "Demo site: the business, prices and data are fictional. Forms send nothing.", "示例网站：商家、价格和数据均为虚构，表单不会发送任何信息。"),
};

/** Wraps every page of a demo site: theme variables, demo notice and footer. Sub-pages pass `nav` to get the header and mobile menu. */
export function SiteShell({ lang, site, page = "", nav, children }: { lang: Lang; site: SiteId; page?: string; nav?: NavItem[]; children: React.ReactNode }) {
  const s = getSite(site);
  const vars = Object.fromEntries(Object.entries(s.colors).map(([k, v]) => [`--${k}`, v]));
  const mark = logo(site);
  return (
    <div {...stylex.props(st.root)} data-site={site}>
      <style>{`:root{${Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(";")}}`}</style>
      {nav && <Header lang={lang} site={site} page={page} name={s.name[lang]} nav={nav} />}
      <p {...stylex.props(st.demo)}>{T.demo[lang]}</p>
      {!nav && <LandingControls lang={lang} site={site} />}
      {!nav && mark && (
        <div {...stylex.props(st.brand)}><img src={mark} alt="" width={48} height={48} {...stylex.props(st.logo)} /><strong>{s.name[lang]}</strong></div>
      )}
      <main>{children}</main>
      <footer {...stylex.props(st.footer, !!nav && st.footerMenuSpace)}>
        {mark && <img src={mark} alt="" width={56} height={56} {...stylex.props(st.logo)} />}
        <strong>{s.name[lang]}</strong>
        <span>{T.demo[lang]}</span>
      </footer>
      {nav && <FooterMenu lang={lang} nav={nav} />}
    </div>
  );
}

const st = stylex.create({
  root: { backgroundColor: "var(--bg)", color: "var(--ink)", minHeight: "100dvh" },
  demo: { textAlign: "center", fontSize: 13, paddingBlock: 6, paddingInline: 16, backgroundColor: "var(--accent)", color: "#111" },
  brand: { display: "flex", alignItems: "center", gap: 10, paddingInline: 20, paddingBlock: 12, fontSize: 18 },
  logo: { flexShrink: 0, borderRadius: 12, boxShadow: "0 0 0 1px var(--line)" },
  footerMenuSpace: { paddingBottom: { default: 36, "@media (max-width: 899px)": "calc(96px + env(safe-area-inset-bottom))" } },
  footer: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 6, textAlign: "center", paddingInline: 20, paddingTop: 36,
    paddingBottom: "calc(36px + env(safe-area-inset-bottom))",
    borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", color: "var(--muted)", fontSize: 14,
  },
});
