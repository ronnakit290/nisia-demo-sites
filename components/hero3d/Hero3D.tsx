"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SiteId } from "@/lib/sites";
import type { Lang } from "@/lib/i18n";

const SCENES: Record<SiteId, () => Promise<{ default: import("./engine").Build }>> = {
  industrial: () => import("./scenes/industrial"),
  clinic: () => import("./scenes/clinic"),
  services: () => import("./scenes/services"),
  hotel: () => import("./scenes/hotel"),
  property: () => import("./scenes/property"),
  florist: () => import("./scenes/florist"),
  restaurant: () => import("./scenes/restaurant"),
};

const HINT: Record<Lang, string> = {
  th: "โมเดลสามมิติเคลื่อนไหว ลากซ้ายขวาเพื่อหมุนได้",
  en: "Animated 3D model. Drag left or right to turn it.",
  zh: "动态三维模型，左右拖动可旋转",
};

/** The photo shows at once; the live 3D scene fades over it when ready. Photo stays if 3D cannot run. */
export function Hero3D({ site, lang, label, children }: { site: SiteId; lang: Lang; label: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    const start = async () => {
      try {
        const [{ mount }, scene] = await Promise.all([import("./engine"), SCENES[site]()]);
        if (gone) return;
        stop = mount(el, scene.default, { ready: () => setLive(true), lost: () => setLive(false) });
      } catch {
        setLive(false); // no WebGL or the chunk failed: the photo stays
      }
    };
    const later = () => setTimeout(start, 200);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onLoad = () => { timer = later(); };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    return () => {
      gone = true;
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      stop?.();
    };
  }, [site]);

  return (
    <div {...stylex.props(s.box)} data-hero3d={live ? "live" : "photo"}>
      {/* Soft ground shadow: the model sits in the hero scene, without a frame. */}
      <div {...stylex.props(s.ground)} aria-hidden="true" />
      <div {...stylex.props(s.photo, live && s.hidden)}>{children}</div>
      <div ref={host} role="img" aria-label={`${label} · ${HINT[lang]}`} aria-hidden={!live} {...stylex.props(s.stage, !live && s.hidden)} />
    </div>
  );
}

const s = stylex.create({
  box: { position: "relative", width: "100%" },
  ground: { position: "absolute", left: "8%", right: "8%", bottom: "-6%", height: "22%", pointerEvents: "none", backgroundImage: "radial-gradient(closest-side, rgba(10,14,20,0.28), transparent)" },
  photo: { position: "relative", transitionProperty: "opacity", transitionDuration: "0.6s" },
  stage: { position: "absolute", inset: 0, transitionProperty: "opacity", transitionDuration: "0.6s" },
  hidden: { opacity: 0, pointerEvents: "none" },
});
