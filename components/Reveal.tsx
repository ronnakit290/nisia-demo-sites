"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Sections of a public page appear as they scroll into view. Only those still below the fold are hidden. */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (path.includes("/dashboard") || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("main section, main > div, body section")].filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.setAttribute("data-reveal", "in"); seen.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const el of waiting) { el.setAttribute("data-reveal", "wait"); seen.observe(el); }
    return () => { seen.disconnect(); for (const el of waiting) el.removeAttribute("data-reveal"); };
  }, [path]);
  return null;
}
