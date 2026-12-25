"use client";
import { ArrowLeft, CalendarDays, Globe, House, Images, LayoutDashboard, Leaf, MapPin, Menu, UtensilsCrossed, X } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LANGS, LANG_LABEL, l, type Lang } from "@/lib/i18n";
import type { SiteId } from "@/lib/sites";
import { pathOf } from "@/lib/seo";
import { logo } from "@/lib/dash/assets";
import { useActiveHref } from "./useActiveHref";

const ALL = l("เว็บตัวอย่างทั้งหมด", "All demos", "全部示例");
const DASH = l("แดชบอร์ดหลังบ้าน", "Back-office dashboard", "后台看板");
const MENU = l("เมนูหลัก", "Main menu", "主菜单");
const CLOSE = l("ปิดเมนู", "Close menu", "关闭菜单");
const LANGUAGE = l("เปลี่ยนภาษา", "Change language", "切换语言");
const ICONS = { home: House, menu: UtensilsCrossed, about: Leaf, gallery: Images, reserve: CalendarDays, contact: MapPin };

/** href is "#section" (single page) or a full path such as "/th/restaurant/menu". */
export type NavItem = { href: string; label: string; icon: NavIcon };
export type NavIcon = "home" | "menu" | "about" | "gallery" | "reserve" | "contact";

/** The one navbar of every demo page: logo and name, then the page menu (if any), all demos, dashboard and language. */
export function Header({ lang, site, page, name, nav = [] }: { lang: Lang; site: SiteId; page: string; name: string; nav?: NavItem[] }) {
  const active = useActiveHref(nav);
  const mark = logo(site);
  const menu = nav.length > 0;
  const [open, setOpen] = useState(false);
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [bar, setBar] = useState({ x: 0, w: 0 });
  // Keep the same object when nothing moved: a new one on every call would render forever and freeze the page on a tap.
  const measure = () => {
    const el = refs.current[active];
    const next = el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 };
    setBar((now) => (now.x === next.x && now.w === next.w ? now : next));
  };
  useLayoutEffect(measure, [active, lang]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, lang]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  /** Icon button with a tooltip. Without a page menu the label shows as text on wide screens. */
  const action = (href: string, label: string, Icon: typeof House, primary?: boolean) => {
    const p = stylex.props(s.action, primary && s.primary);
    return (
      <Link href={href} aria-label={label} data-tip={label} {...p} className={`${p.className} ${menu ? "tip" : "tip tip-narrow"}`}>
        <Icon size={18} aria-hidden />
        {!menu && <span {...stylex.props(s.actionText)}>{label}</span>}
      </Link>
    );
  };
  const langLinks = LANGS.map((x) => (
    <Link key={x} href={pathOf(x, site, page)} hrefLang={x} {...stylex.props(s.lang, x === lang && s.langOn)}>
      {LANG_LABEL[x]}
    </Link>
  ));
  return (
    <>
      <header {...stylex.props(s.header)}>
        <Link href={pathOf(lang, site)} {...stylex.props(s.name)}>{mark && <img src={mark} alt="" width={36} height={36} {...stylex.props(s.logo)} />}<span {...stylex.props(s.nameText)}>{name}</span></Link>
        {menu && (
          <nav aria-label={MENU[lang]} {...stylex.props(s.nav)}>
            <span aria-hidden {...stylex.props(s.bar(`translateX(${bar.x}px)`, bar.w))} />
            {nav.map((n) => (
              <Link key={n.href} href={n.href} ref={(el) => { refs.current[n.href] = el; }} aria-current={active === n.href ? "page" : undefined} {...stylex.props(s.link)}>
                {n.label}
              </Link>
            ))}
          </nav>
        )}
        <div {...stylex.props(s.actions)}>
          {action(pathOf(lang), ALL[lang], ArrowLeft)}
          {action(pathOf(lang, site, "dashboard"), DASH[lang], LayoutDashboard, true)}
          <div {...stylex.props(s.langs)}>{langLinks}</div>
          <details {...stylex.props(s.langMenu)}>
            <summary aria-label={LANGUAGE[lang]} {...stylex.props(s.action)}><Globe size={18} aria-hidden /></summary>
            <div {...stylex.props(s.langList)}>{langLinks}</div>
          </details>
          {menu && (
            <button type="button" aria-label={MENU[lang]} aria-expanded={open} onClick={() => setOpen(true)} {...stylex.props(s.action, s.burger)}>
              <Menu size={20} aria-hidden />
            </button>
          )}
        </div>
      </header>
      {menu && open && (
        <div {...stylex.props(s.scrim)} onClick={() => setOpen(false)}>
          <nav aria-label={MENU[lang]} onClick={(e) => e.stopPropagation()} {...stylex.props(s.drawer)}>
            <button type="button" autoFocus aria-label={CLOSE[lang]} onClick={() => setOpen(false)} {...stylex.props(s.action, s.close)}><X size={20} aria-hidden /></button>
            {nav.map((n) => {
              const Icon = ICONS[n.icon];
              return (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active === n.href ? "page" : undefined} {...stylex.props(s.drawerLink, active === n.href && s.langOn)}>
                  <Icon size={20} aria-hidden />{n.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}

const narrow = "@media (max-width: 700px)";
const phone = "@media (max-width: 600px)";
const drawerAt = "@media (max-width: 999px)";
const slide = stylex.keyframes({ from: { transform: "translateX(100%)" }, to: { transform: "none" } });
const fade = stylex.keyframes({ from: { opacity: 0 }, to: { opacity: 1 } });
const s = stylex.create({
  header: { position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", gap: { default: 12, [phone]: 6 }, minHeight: 64, paddingInline: { default: 16, [phone]: 10 }, backgroundColor: "color-mix(in srgb, var(--surface) 90%, transparent)", backdropFilter: "blur(14px)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  name: { display: "flex", alignItems: "center", gap: 8, fontWeight: 700, minWidth: 0, marginInlineEnd: "auto" },
  nameText: { minWidth: 0, overflow: "hidden", display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: 2, lineHeight: 1.25, fontSize: { default: 16, [phone]: 14 } },
  logo: { flexShrink: 0, borderRadius: 8 },
  nav: { position: "relative", display: { default: "flex", [drawerAt]: "none" }, flexShrink: 0 },
  link: { paddingBlock: 8, paddingInline: 10, fontSize: 15, whiteSpace: "nowrap" },
  bar: (transform: string, width: number) => ({ position: "absolute", bottom: 0, left: 0, height: 3, borderRadius: 3, backgroundColor: "var(--accent)", transform, width, transition: "transform 320ms cubic-bezier(0.34,1.3,0.5,1), width 320ms" }),
  actions: { display: "flex", alignItems: "center", flexShrink: 0, gap: { default: 8, [phone]: 6 } },
  action: { display: "flex", alignItems: "center", justifyContent: "center", gap: 6, flexShrink: 0, minWidth: 38, height: 38, paddingBlock: 0, paddingInline: 9, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", color: "var(--ink)", fontSize: 13, whiteSpace: "nowrap", listStyle: "none", cursor: "pointer" },
  primary: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  actionText: { display: { default: "inline", [narrow]: "none" } },
  langs: { display: { default: "flex", [phone]: "none" }, gap: 2 },
  lang: { whiteSpace: "nowrap", fontSize: 13, paddingBlock: 6, paddingInline: 8, borderRadius: 999, textAlign: "center" },
  langOn: { backgroundColor: "var(--brand)", color: "var(--brandInk)" },
  langMenu: { display: { default: "none", [phone]: "block" }, position: "relative" },
  langList: { position: "absolute", top: 46, right: 0, display: "grid", gap: 2, padding: 6, minWidth: 88, borderRadius: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", backgroundColor: "var(--surface)", boxShadow: "0 12px 30px rgba(0,0,0,0.2)", animation: "rise 180ms both" },
  burger: { display: { default: "none", [drawerAt]: "flex" } },
  scrim: { position: "fixed", inset: 0, zIndex: 50, backgroundColor: "rgba(0,0,0,0.45)", animationName: fade, animationDuration: "200ms" },
  drawer: { position: "absolute", top: 0, right: 0, bottom: 0, width: "min(280px, 82vw)", display: "flex", flexDirection: "column", gap: 4, overflowY: "auto", padding: 12, paddingBottom: "calc(12px + env(safe-area-inset-bottom))", backgroundColor: "var(--surface)", color: "var(--ink)", animationName: slide, animationDuration: "240ms", animationTimingFunction: "cubic-bezier(0.2,0.7,0.2,1)" },
  close: { alignSelf: "flex-end" },
  drawerLink: { display: "flex", alignItems: "center", gap: 12, paddingBlock: 12, paddingInline: 14, borderRadius: 12 },
});
