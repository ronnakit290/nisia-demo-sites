"use client";
import { ChevronRight, Flame } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { useMemo, useState } from "react";
import { Dialog, openDialog } from "@/components/Dialog";
import { Autocomplete, TextField } from "@/components/fields";
import { Button, Grid } from "@/components/ui";
import { money, type Lang } from "@/lib/i18n";
import { DIET_FILTERS, DISH_CATEGORIES, REST_COPY, REST_DISHES, type Dish, type DishCategory } from "./content";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";

const DISH_DIALOG = "restaurant-dish";

export function MenuClient({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<DishCategory>("all");
  const [diet, setDiet] = useState("all");
  const [q, setQ] = useState("");
  const [activeDish, setActiveDish] = useState<Dish>(REST_DISHES[0]);

  const dietOptions = useMemo(() => DIET_FILTERS.map((f) => ({ value: f.value, label: f.label[lang] })), [lang]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return REST_DISHES.filter((d) => {
      if (cat !== "all" && d.category !== cat) return false;
      if (diet === "mild" && d.spice > 1) return false;
      if (diet === "spicy" && d.spice < 2) return false;
      if (diet === "veg" && !d.vegetarian) return false;
      if (diet === "gf" && !d.glutenFree) return false;
      if (!query) return true;
      return (
        d.name[lang].toLowerCase().includes(query) ||
        d.short[lang].toLowerCase().includes(query) ||
        d.ingredients[lang].toLowerCase().includes(query)
      );
    });
  }, [cat, diet, q, lang]);

  const openDish = (d: Dish) => {
    setActiveDish(d);
    openDialog(DISH_DIALOG);
  };

  return (
    <div {...stylex.props(s.stack)}>
      <div {...stylex.props(s.filters)}>
        <div role="tablist" {...stylex.props(s.pills)}>
          {DISH_CATEGORIES.map((c) => {
            const on = cat === c.id;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setCat(c.id)}
                {...stylex.props(s.pill, on && s.pillOn)}
              >
                {c.label[lang]}
              </button>
            );
          })}
        </div>
        <div {...stylex.props(s.controls)}>
          <div {...stylex.props(s.ctrl)}>
            <TextField
              label={REST_COPY.searchDishLabel[lang]}
              value={q}
              onChange={setQ}
              inputMode="search"
              placeholder={REST_COPY.searchDishPh[lang]}
            />
          </div>
          <div {...stylex.props(s.ctrl)}>
            <Autocomplete
              lang={lang}
              label={REST_COPY.dietFilterLabel[lang]}
              options={dietOptions}
              value={diet}
              onChange={setDiet}
            />
          </div>
        </div>
      </div>

      <p {...stylex.props(s.count)}>
        {REST_COPY.countPrefix[lang]} <strong>{filtered.length}</strong> {REST_COPY.countUnit[lang]}
      </p>

      {filtered.length === 0 ? (
        <div {...stylex.props(s.empty)}>
          <p>{REST_COPY.emptyMenu[lang]}</p>
          <Button variant="ghost" onClick={() => { setCat("all"); setDiet("all"); setQ(""); }}>
            {REST_COPY.resetBtn[lang]}
          </Button>
        </div>
      ) : (
        <Grid min={270}>
          {filtered.map((d) => (
            <div key={d.id} className="reveal">
              <article {...stylex.props(s.card)}>
                <div {...stylex.props(s.artWrap)}>
                  <Photo src={itemImage("restaurant", d.id)} alt={d.name[lang]} styles={s.fill} />
                  {d.signature && <span {...stylex.props(s.sigBadge)}>{REST_COPY.tagSig[lang]}</span>}
                </div>
                <div {...stylex.props(s.body)}>
                  <div {...stylex.props(s.metaRow)}>
                    <span>{DISH_CATEGORIES.find((c) => c.id === d.category)?.label[lang]}</span>
                    <span aria-label={`${REST_COPY.spiceLabel[lang]}: ${REST_COPY.spiceNames[d.spice][lang]}`}>
                      {d.spice === 0 ? "-" : Array.from({ length: d.spice }, (_, i) => <Flame key={i} size={14} aria-hidden />)}
                    </span>
                  </div>
                  <h3 {...stylex.props(s.title)}>{d.name[lang]}</h3>
                  <p {...stylex.props(s.short)}>{d.short[lang]}</p>
                  <div {...stylex.props(s.tags)}>
                    {d.vegetarian && <span {...stylex.props(s.tag)}>{REST_COPY.tagVeg[lang]}</span>}
                    {d.glutenFree && <span {...stylex.props(s.tag)}>{REST_COPY.tagGf[lang]}</span>}
                  </div>
                  <div {...stylex.props(s.foot)}>
                    <strong {...stylex.props(s.price)}>{money(d.price, lang)}</strong>
                    <button type="button" onClick={() => openDish(d)} {...stylex.props(s.detailBtn)}>
                      {REST_COPY.ingredientsLabel[lang]} <ChevronRight size={14} aria-hidden />
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </Grid>
      )}

      <Dialog dialogKey={DISH_DIALOG} lang={lang} title={activeDish.name[lang]}>
        <div {...stylex.props(s.dlg)}>
          <div {...stylex.props(s.dlgArt)}>
            <Photo src={itemImage("restaurant", activeDish.id)} alt={activeDish.name[lang]} styles={s.fill} />
          </div>
          <p>{activeDish.detail[lang]}</p>
          <dl {...stylex.props(s.dl)}>
            <div {...stylex.props(s.dlRow)}>
              <dt {...stylex.props(s.dt)}>{REST_COPY.ingredientsLabel[lang]}</dt>
              <dd {...stylex.props(s.dd)}>{activeDish.ingredients[lang]}</dd>
            </div>
            <div {...stylex.props(s.dlRow)}>
              <dt {...stylex.props(s.dt)}>{REST_COPY.spiceLabel[lang]}</dt>
              <dd {...stylex.props(s.dd)}>{REST_COPY.spiceNames[activeDish.spice][lang]}</dd>
            </div>
          </dl>
          <strong {...stylex.props(s.price)}>{money(activeDish.price, lang)}</strong>
        </div>
      </Dialog>
    </div>
  );
}

const s = stylex.create({
  fill: { height: "100%" },
  stack: { display: "grid", gap: 20 },
  filters: {
    display: "grid", gap: 16, padding: 20,
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
  },
  pills: { display: "flex", flexWrap: "wrap", gap: 8 },
  pill: {
    minHeight: 40, paddingInline: 16, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    backgroundColor: "transparent", color: "var(--ink)", fontWeight: 600, fontSize: 14,
    transition: "background-color 180ms, border-color 180ms",
  },
  pillOn: { backgroundColor: "var(--brand)", borderColor: "var(--brand)", color: "var(--brandInk)" },
  controls: { display: "grid", gap: 12, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 680px)": "1fr" } },
  ctrl: { minWidth: 0 },
  count: { fontSize: 14, color: "var(--muted)" },
  empty: { padding: 36, textAlign: "center", borderWidth: 1, borderStyle: "dashed", borderColor: "var(--line)", display: "grid", gap: 12, justifyItems: "center" },
  card: {
    height: "100%", display: "flex", flexDirection: "column",
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    transition: "border-color 200ms, transform 200ms",
    transform: { default: "none", ":hover": "translateY(-3px)" },
  },
  artWrap: { position: "relative", aspectRatio: "280 / 176", overflow: "hidden", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  sigBadge: { position: "absolute", top: 10, left: 10, paddingBlock: 3, paddingInline: 10, backgroundColor: "var(--accent)", color: "#1d1712", fontSize: 12, fontWeight: 700 },
  body: { padding: 18, display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 },
  metaRow: { display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)" },
  title: { fontSize: "1.12rem", fontWeight: 700 },
  short: { fontSize: 14, color: "var(--muted)", flexGrow: 1 },
  tags: { display: "flex", flexWrap: "wrap", gap: 6 },
  tag: { fontSize: 11, paddingBlock: 2, paddingInline: 8, borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", color: "var(--accent)" },
  foot: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, paddingTop: 10, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "var(--line)" },
  price: { fontSize: "1.1rem", color: "var(--accent)" },
  detailBtn: { backgroundColor: "transparent", borderWidth: 0, color: "var(--ink)", fontSize: 13, fontWeight: 600, padding: 4 },
  dlg: { display: "grid", gap: 12 },
  dlgArt: { aspectRatio: "280 / 176", overflow: "hidden" },
  dl: { display: "grid", gap: 8, margin: 0 },
  dlRow: { display: "grid", gap: 2, paddingBottom: 6, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  dt: { fontSize: 12, color: "var(--muted)" },
  dd: { margin: 0, fontWeight: 600, fontSize: 14 },
});
