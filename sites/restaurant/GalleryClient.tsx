"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import { Dialog, openDialog } from "@/components/Dialog";
import { Button } from "@/components/ui";
import type { Lang } from "@/lib/i18n";
import { GALLERY_CATEGORIES, REST_COPY, REST_GALLERY, type GalleryCategory } from "./content";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";

const GALLERY_DIALOG = "restaurant-gallery-view";

export function GalleryClient({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<GalleryCategory>("all");
  const [idx, setIdx] = useState(0);

  const items = useMemo(
    () => (cat === "all" ? REST_GALLERY : REST_GALLERY.filter((g) => g.category === cat)),
    [cat],
  );
  const current = items[idx] ?? REST_GALLERY[0];

  const openItem = (i: number) => {
    setIdx(i);
    openDialog(GALLERY_DIALOG);
  };

  return (
    <div {...stylex.props(s.stack)}>
      <div role="tablist" {...stylex.props(s.pills)}>
        {GALLERY_CATEGORIES.map((c) => {
          const on = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => { setCat(c.id); setIdx(0); }}
              {...stylex.props(s.pill, on && s.pillOn)}
            >
              {c.label[lang]}
            </button>
          );
        })}
      </div>

      <div {...stylex.props(s.grid)}>
        {items.map((item, i) => (
          <div key={item.id} className="reveal">
            <button
              type="button"
              onClick={() => openItem(i)}
              {...stylex.props(s.tile)}
              aria-label={item.title[lang]}
            >
              <div {...stylex.props(s.art)}>
                <Photo src={itemImage("restaurant", item.id)} alt={item.title[lang]} styles={s.fill} />
              </div>
              <div {...stylex.props(s.caption)}>
                <strong {...stylex.props(s.tileTitle)}>{item.title[lang]}</strong>
                <span {...stylex.props(s.tileSub)}>{item.caption[lang]}</span>
              </div>
            </button>
          </div>
        ))}
      </div>

      <Dialog dialogKey={GALLERY_DIALOG} lang={lang} title={current.title[lang]}>
        <div {...stylex.props(s.lightbox)}>
          <div {...stylex.props(s.lightArt)}>
            <Photo src={itemImage("restaurant", current.id)} alt={current.title[lang]} styles={s.fill} />
          </div>
          <p {...stylex.props(s.lightCap)}>{current.caption[lang]}</p>
          <p {...stylex.props(s.lightNote)}>{current.note[lang]}</p>
          <div {...stylex.props(s.lightNav)}>
            <Button
              variant="ghost"
              onClick={() => setIdx((prev) => (prev - 1 + items.length) % items.length)}
            >
              <ChevronLeft size={16} aria-hidden /> {REST_COPY.prevBtn[lang]}
            </Button>
            <span {...stylex.props(s.pager)}>
              {idx + 1} / {items.length}
            </span>
            <Button
              variant="ghost"
              onClick={() => setIdx((prev) => (prev + 1) % items.length)}
            >
              {REST_COPY.nextBtn[lang]} <ChevronRight size={16} aria-hidden />
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

const s = stylex.create({
  fill: { height: "100%" },
  stack: { display: "grid", gap: 22 },
  pills: { display: "flex", flexWrap: "wrap", gap: 8 },
  pill: {
    minHeight: 40, paddingInline: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    backgroundColor: "transparent", color: "var(--ink)", fontWeight: 600, fontSize: 14,
  },
  pillOn: { backgroundColor: "var(--brand)", borderColor: "var(--brand)", color: "var(--brandInk)" },
  grid: { display: "grid", gap: 18, gridTemplateColumns: { default: "repeat(auto-fill, minmax(min(290px, 100%), 1fr))" } },
  tile: {
    width: "100%", height: "100%", padding: 0, textAlign: "start",
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    display: "flex", flexDirection: "column", overflow: "hidden",
    transition: "transform 220ms, border-color 220ms",
    transform: { default: "none", ":hover": "translateY(-4px)" },
  },
  art: { aspectRatio: "360 / 240", overflow: "hidden" },
  caption: { padding: 16, display: "grid", gap: 4 },
  tileTitle: { fontSize: "1.02rem", color: "var(--ink)" },
  tileSub: { fontSize: 13, color: "var(--muted)" },
  lightbox: { display: "grid", gap: 12 },
  lightArt: { aspectRatio: "360 / 240", overflow: "hidden", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)" },
  lightCap: { fontWeight: 600 },
  lightNote: { color: "var(--muted)", fontSize: 14 },
  lightNav: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" },
  pager: { fontSize: 13, color: "var(--muted)" },
});
