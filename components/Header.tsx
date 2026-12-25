"use client";
import { ArrowLeft } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LANGS, LANG_LABEL, l, type Lang } from "@/lib/i18n";
import type { SiteId } from "@/lib/sites";
import { pathOf } from "@/lib/seo";
import { logo } from "@/lib/dash/assets";
import { useActiveHref } from "./useActiveHref";

const ALL = l("เว็บตัวอย่างทั้งหมด", "All demos", "全部示例");

/** href is "#section" (single page) or a full path such as "/th/restaurant/menu". */
export type NavItem = { href: string; label: string; icon: NavIcon };
export type NavIcon = "home" | "menu" | "about" | "gallery" | "reserve" | "contact";

export function Header({ lang, site, page, name, nav }: { lang: Lang; site: SiteId; page: string; name: string; nav: NavItem[] }) {
  const active = useActiveHref(nav);
  const mark = logo(site);
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [bar, setBar] = useState({ x: 0, w: 0 });
  const measure = () => {
    const el = refs.current[active];
    setBar(el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 });
  };
  useLayoutEffect(measure, [active, lang]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  });
  return (
    <header {...stylex.props(s.header)}>
      <Link href={`/${lang}`} {...stylex.props(s.back)} aria-label={ALL[lang]}><ArrowLeft size={20} aria-hidden /></Link>
      <Link href={`/${lang}/${site}`} {...stylex.props(s.name)}>{mark && <img src={mark} alt="" width={36} height={36} {...stylex.props(s.logo)} />}<span {...stylex.props(s.nameText)}>{name}</span></Link>
      <nav {...stylex.props(s.nav)}>
        <span aria-hidden {...stylex.props(s.bar(`translateX(${bar.x}px)`, bar.w))} />
        {nav.map((n) => (
          <Link key={n.href} href={n.href} ref={(el) => { refs.current[n.href] = el; }} aria-current={active === n.href ? "page" : undefined} {...stylex.props(s.link)}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div {...stylex.props(s.langs)}>
        {LANGS.map((x) => (
          <Link key={x} href={pathOf(x, site, page)} hrefLang={x} {...stylex.props(s.lang, x === lang && s.langOn)}>
            {LANG_LABEL[x]}
          </Link>
        ))}
      </div>
    </header>
  );
}

const s = stylex.create({
  header: { position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", gap: 12, minHeight: 64, paddingInline: 16, backgroundColor: "color-mix(in srgb, var(--surface) 90%, transparent)", backdropFilter: "blur(14px)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  back: { display: "flex", justifyContent: "center", width: 32, flexShrink: 0, textAlign: "center" },
  name: { display: "flex", alignItems: "center", gap: 8, fontWeight: 700, minWidth: 0 },
  nameText: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 },
  logo: { flexShrink: 0, borderRadius: 8 },
  nav: { position: "relative", display: { default: "flex", "@media (max-width: 899px)": "none" }, marginInlineStart: "auto" },
  link: { paddingBlock: 8, paddingInline: 12, fontSize: 15, whiteSpace: "nowrap" },
  bar: (transform: string, width: number) => ({ position: "absolute", bottom: 0, left: 0, height: 3, borderRadius: 3, backgroundColor: "var(--accent)", transform, width, transition: "transform 320ms cubic-bezier(0.34,1.3,0.5,1), width 320ms" }),
  langs: { display: "flex", flexShrink: 0, gap: 2, marginInlineStart: { default: 0, "@media (max-width: 899px)": "auto" } },
  lang: { whiteSpace: "nowrap", fontSize: 13, paddingBlock: 6, paddingInline: 8, borderRadius: 999 },
  langOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
});
