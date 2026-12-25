import * as stylex from "@stylexjs/stylex";
import type { StyleXStyles } from "@stylexjs/stylex";

/** A generated picture with fixed dimensions (no layout shift), cropped from the centre. */
export function Photo({ src, alt, w = 800, h = 600, eager, round, styles }: { src: string | null; alt: string; w?: number; h?: number; eager?: boolean; round?: boolean; styles?: StyleXStyles }) {
  if (!src) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" {...(eager ? { fetchPriority: "high" as const } : {})} {...stylex.props(s.img, s.ratio(`${w} / ${h}`), round && s.round, styles)} />;
}

const s = stylex.create({
  img: { display: "block", width: "100%", height: "auto", objectFit: "cover", objectPosition: "center" },
  ratio: (aspectRatio: string) => ({ aspectRatio }),
  round: { borderRadius: "var(--radius)" },
  banner: { width: "100%", maxWidth: 1180, marginInline: "auto", paddingInline: 16, paddingBlock: 24 },
  bannerImg: { aspectRatio: { default: "16 / 9", "@media (min-width: 700px)": "12 / 5" } },
});

/** Full-width banner between landing sections. */
export function Banner({ src, alt }: { src: string | null; alt: string }) {
  if (!src) return null;
  return <div {...stylex.props(s.banner)}><Photo src={src} alt={alt} w={1280} h={720} round styles={s.bannerImg} /></div>;
}
