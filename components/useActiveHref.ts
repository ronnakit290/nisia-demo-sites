"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Active nav item: by pathname for page links, by scroll position for "#section" links. */
export function useActiveHref(nav: { href: string }[]): string {
  const pathname = usePathname().replace(/\/?$/, "/");
  const [section, setSection] = useState(nav[0]?.href ?? "");
  const hashNav = nav.every((n) => n.href.startsWith("#"));
  const key = nav.map((n) => n.href).join(",");
  useEffect(() => {
    if (!hashNav) return;
    const onScroll = () => {
      let current = key.split(",")[0];
      for (const href of key.split(",")) {
        const el = document.getElementById(href.slice(1));
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = href;
      }
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hashNav, key]);
  return hashNav ? section : pathname;
}
