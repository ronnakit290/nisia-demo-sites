import * as stylex from "@stylexjs/stylex";

/**
 * Faint picture behind a hero section, tinted with the section's own colour: strong behind the text, open behind
 * the artwork, fading into the next section. Put it first inside a <section> that has `heroStage`.
 * The picture is decoration only (empty alt, low priority).
 */
export function HeroBackdrop({ src, tone = "var(--bg)", into = "var(--bg)" }: { src: string | null; tone?: string; into?: string }) {
  if (!src) return null;
  return (
    <div {...stylex.props(s.back)} aria-hidden="true" data-hero-backdrop="">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" decoding="async" fetchPriority="low" {...stylex.props(s.img)} />
      <div {...stylex.props(s.shade(tone))} />
      <div {...stylex.props(s.fade(into))} />
    </div>
  );
}

/** For the hero <section> that holds the backdrop. */
// Muted text is darker on a picture than on a flat page (--heroMuted, see globals.css).
export const hero = stylex.create({ stage: { position: "relative", isolation: "isolate", "--muted": "var(--heroMuted, var(--muted))" } });
export const heroStage = hero.stage;

const drift = stylex.keyframes({ from: { transform: "scale(1.02)" }, to: { transform: "scale(1.1) translate3d(-1.2%, -0.8%, 0)" } });
const mix = (tone: string, percent: number) => `color-mix(in srgb, ${tone} ${percent}%, transparent)`;

const s = stylex.create({
  back: { position: "absolute", inset: 0, overflow: "hidden", zIndex: -1, pointerEvents: "none" },
  img: {
    position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
    animationName: { default: drift, "@media (prefers-reduced-motion: reduce)": "none" },
    animationDuration: "28s", animationIterationCount: "infinite", animationDirection: "alternate", animationTimingFunction: "ease-in-out",
  },
  shade: (tone: string) => ({
    position: "absolute", inset: 0,
    backgroundImage: {
      default: `linear-gradient(90deg, ${mix(tone, 93)} 0%, ${mix(tone, 91)} 50%, ${mix(tone, 68)} 70%, ${mix(tone, 58)} 100%)`,
      // Stacked layout: the text is on top, the 3D scene below it.
      "@media (max-width: 860px)": `linear-gradient(180deg, ${mix(tone, 92)} 0%, ${mix(tone, 91)} 66%, ${mix(tone, 68)} 84%, ${mix(tone, 62)} 100%)`,
    },
  }),
  fade: (into: string) => ({ position: "absolute", left: 0, right: 0, bottom: 0, height: 72, backgroundImage: `linear-gradient(transparent, ${into})` }),
});
