"use client";
import { CalendarDays, Ellipsis, House, Images, Leaf, MapPin, UtensilsCrossed } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { useEffect, useState } from "react";
import { l, type Lang } from "@/lib/i18n";
import type { NavIcon, NavItem } from "./Header";
import { useActiveHref } from "./useActiveHref";

const ICONS = { home: House, menu: UtensilsCrossed, about: Leaf, gallery: Images, reserve: CalendarDays, contact: MapPin };
const T = { menu: l("เมนูหลัก", "Main menu", "主菜单"), more: l("เพิ่มเติม", "More", "更多") };

/** Mobile floating capsule menu (Luminos style). Shows 4 items plus "More" when there are more than 5. */
export function FooterMenu({ lang, nav }: { lang: Lang; nav: NavItem[] }) {
  const active = useActiveHref(nav);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [pressed, setPressed] = useState(false);
  const overflow = nav.length > 5;
  const main = overflow ? nav.slice(0, 4) : nav;
  const count = main.length + (overflow ? 1 : 0);
  let index = main.findIndex((n) => n.href === active);
  if (index < 0 && overflow) index = 4;

  useEffect(() => {
    let last = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const d = y - last;
      last = y;
      travel = Math.sign(d) === Math.sign(travel) ? travel + d : d;
      if (y <= 64 || travel < -8) setHidden(false);
      else if (travel > 8) { setHidden(true); setOpen(false); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav aria-label={T.menu[lang]} onFocus={() => setHidden(false)} {...stylex.props(s.wrap, hidden && s.hidden)}>
      {open && (
        <div {...stylex.props(s.sheet)}>
          {nav.slice(4).map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} {...stylex.props(s.sheetLink)}>
              <Icon name={n.icon} /> {n.label}
            </Link>
          ))}
        </div>
      )}
      <div
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerCancel={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        {...stylex.props(s.bar, pressed && s.pressed)}
      >
        {index >= 0 && <span aria-hidden {...stylex.props(s.pill(`calc((100% - 12px) / ${count})`, `translateX(${index * 100}%)`))} />}
        {main.map((n, i) => (
          <Link key={n.href} href={n.href} aria-label={n.label} aria-current={i === index ? "page" : undefined} {...stylex.props(s.item, i === index && s.itemOn)}>
            <Icon name={n.icon} />
            <span {...stylex.props(s.label)}>{n.label}</span>
          </Link>
        ))}
        {overflow && (
          <button type="button" aria-expanded={open} aria-label={T.more[lang]} onClick={() => setOpen(!open)} {...stylex.props(s.item, index === 4 && s.itemOn)}>
            <Ellipsis size={22} aria-hidden />
            <span {...stylex.props(s.label)}>{T.more[lang]}</span>
          </button>
        )}
      </div>
    </nav>
  );
}

function Icon({ name }: { name: NavIcon }) {
  const C = ICONS[name];
  return <C size={22} aria-hidden />;
}

const short = "@media (max-height: 500px)";
const s = stylex.create({
  wrap: { position: "fixed", zIndex: 40, left: 5, right: 5, bottom: "calc(5px + env(safe-area-inset-bottom))", display: { default: "none", "@media (max-width: 899px)": "block", "@media print": "none" }, transition: "transform 260ms" },
  hidden: { transform: "translateY(calc(100% + 16px + env(safe-area-inset-bottom)))" },
  bar: {
    position: "relative", display: "flex", padding: 6, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "rgba(255,255,255,0.9)",
    backgroundColor: { default: "rgba(255,255,255,0.94)", "@supports (backdrop-filter: blur(1px))": "rgba(255,255,255,0.72)" },
    backdropFilter: "blur(28px) saturate(180%)", boxShadow: "0 10px 30px rgba(11,27,58,0.18)", color: "#1b2433", userSelect: "none", WebkitTouchCallout: "none", transition: "transform 260ms",
  },
  pressed: { transform: "scale(0.95)", transitionDuration: "140ms" },
  pill: (width: string, transform: string) => ({ position: "absolute", top: 6, bottom: 6, left: 6, width, transform, borderRadius: 999, backgroundColor: "var(--brand)", transition: "transform 320ms cubic-bezier(0.34,1.3,0.5,1)" }),
  item: { position: "relative", flex: "1 1 0", minWidth: 0, height: { default: 52, [short]: 44 }, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, borderWidth: 0, borderRadius: 999, padding: 0, backgroundColor: { default: "transparent", ":active": "rgba(11,27,58,0.09)" } },
  itemOn: { color: "var(--brandInk)", fontWeight: 600, backgroundColor: { default: "transparent", ":active": "rgba(255,255,255,0.18)" } },
  label: { display: { default: "block", [short]: "none" }, fontSize: 11, lineHeight: 1.3, maxWidth: "100%", paddingInline: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  sheet: { display: "grid", gap: 4, padding: 10, marginBottom: 6, borderRadius: 22, backgroundColor: "#fff", color: "#1b2433", boxShadow: "0 10px 30px rgba(11,27,58,0.18)", animation: "rise 200ms both" },
  sheetLink: { display: "flex", alignItems: "center", gap: 10, padding: 12, borderRadius: 12, backgroundColor: { default: "transparent", ":active": "rgba(11,27,58,0.09)" } },
});
