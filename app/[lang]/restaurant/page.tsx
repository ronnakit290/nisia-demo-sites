import { Hero3D } from "@/components/hero3d/Hero3D";
import { ArrowRight } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Grid, Section } from "@/components/ui";
import { asLang, money } from "@/lib/i18n";
import { pathOf, siteMetadata } from "@/lib/seo";
import {
  RESTAURANT_PAGE_TITLES,
  REST_COPY,
  REST_DISHES,
  REST_PILLARS,
  restaurantBaseJsonLd,
  restaurantNav,
} from "@/sites/restaurant/content";
import { HomeHoursCalendar } from "@/sites/restaurant/ReserveClient";
import { Banner, Photo } from "@/components/Photo";
import { image, itemImage } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "", RESTAURANT_PAGE_TITLES.home);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const signatures = REST_DISHES.filter((d) => d.signature);

  return (
    <SiteShell lang={lang} site="restaurant" page="" nav={restaurantNav(lang)}>
      <JsonLd data={restaurantBaseJsonLd(lang, "")} />

      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.heroWrap)}>
          <div className="rise" {...stylex.props(s.heroText)}>
            <span {...stylex.props(s.eyebrow)}>{REST_COPY.eyebrow[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{REST_COPY.heroTitle[lang]}</h1>
            <p {...stylex.props(s.lead)}>{REST_COPY.heroLead[lang]}</p>
            <div {...stylex.props(s.ctas)}>
              <Link href={pathOf(lang, "restaurant", "reserve")} {...stylex.props(s.primaryBtn)}>
                {REST_COPY.ctaReserve[lang]}
              </Link>
              <Link href={pathOf(lang, "restaurant", "menu")} {...stylex.props(s.ghostBtn)}>
                {REST_COPY.ctaMenu[lang]}
              </Link>
            </div>
          </div>
          <div className="rise" {...stylex.props(s.heroArt)}>
            <Hero3D site="restaurant" lang={lang} label={SCENE_ALT.restaurant.hero[lang]}>
              <Photo src={image("restaurant", "hero")} alt={SCENE_ALT.restaurant.hero[lang]} w={1280} h={720} eager round />
            </Hero3D>
          </div>
        </div>
      </section>

      <Banner src={image("restaurant", "banner")} alt={SCENE_ALT.restaurant.banner[lang]} />

      <Section title={REST_COPY.sigTitle[lang]} lead={REST_COPY.sigLead[lang]}>
        <Grid min={280}>
          {signatures.map((d) => (
            <div key={d.id} className="reveal">
              <article {...stylex.props(s.card)}>
                <div {...stylex.props(s.artWrap)}>
                  <Photo src={itemImage("restaurant", d.id)} alt={d.name[lang]} styles={s.fill} />
                </div>
                <div {...stylex.props(s.cardBody)}>
                  <h3 {...stylex.props(s.cardTitle)}>{d.name[lang]}</h3>
                  <p {...stylex.props(s.cardText)}>{d.short[lang]}</p>
                  <strong {...stylex.props(s.price)}>{money(d.price, lang)}</strong>
                </div>
              </article>
            </div>
          ))}
        </Grid>
        <div {...stylex.props(s.moreRow)}>
          <Link href={pathOf(lang, "restaurant", "menu")} {...stylex.props(s.ghostBtn)}>
            {REST_COPY.ctaMenu[lang]}
            <ArrowRight size={16} aria-hidden />
          </Link>
          <Link href={pathOf(lang, "restaurant", "gallery")} {...stylex.props(s.ghostBtn)}>
            {REST_COPY.ctaGallery[lang]}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Section>

      <Section title={REST_COPY.pillarsTitle[lang]} lead={REST_COPY.pillarsLead[lang]}>
        <Grid min={240}>
          {REST_PILLARS.map((p) => (
            <div key={p.num} className="reveal">
              <article {...stylex.props(s.pillar)}>
                <span {...stylex.props(s.pillarNum)}>{p.num}</span>
                <h3 {...stylex.props(s.cardTitle)}>{p.title[lang]}</h3>
                <p {...stylex.props(s.cardText)}>{p.body[lang]}</p>
              </article>
            </div>
          ))}
        </Grid>
        <div {...stylex.props(s.moreRow)}>
          <Link href={pathOf(lang, "restaurant", "about")} {...stylex.props(s.ghostBtn)}>
            {REST_COPY.ctaAbout[lang]}
            <ArrowRight size={16} aria-hidden />
          </Link>
          <Link href={pathOf(lang, "restaurant", "contact")} {...stylex.props(s.ghostBtn)}>
            {RESTAURANT_PAGE_TITLES.contact[lang]}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Section>

      <Section title={REST_COPY.homeCalTitle[lang]} lead={REST_COPY.homeCalLead[lang]}>
        <HomeHoursCalendar lang={lang} />
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  fill: { height: "100%" },
  hero: {
    paddingTop: { default: 60, "@media (max-width: 760px)": 36 },
    paddingBottom: { default: 64, "@media (max-width: 760px)": 40 },
    paddingInline: 20,
    backgroundImage: "radial-gradient(circle at 78% 28%, rgba(224,165,38,0.16) 0%, transparent 48%), radial-gradient(circle at 12% 85%, rgba(178,58,30,0.2) 0%, transparent 44%)",
    borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)",
  },
  heroWrap: {
    maxWidth: 1120, marginInline: "auto", display: "grid", gap: 36, alignItems: "center",
    gridTemplateColumns: { default: "1.1fr 0.9fr", "@media (max-width: 860px)": "1fr" },
  },
  heroText: { display: "grid", gap: 18, justifyItems: "start" },
  eyebrow: {
    fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", color: "var(--accent)",
    paddingBlock: 4, paddingInline: 12,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)",
  },
  h1: { fontSize: "clamp(1.9rem, 4.4vw, 3.1rem)", lineHeight: 1.24, color: "var(--ink)" },
  lead: { fontSize: "1.02rem", color: "var(--muted)", maxWidth: 560 },
  ctas: { display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 },
  primaryBtn: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 46, paddingInline: 22,
    backgroundColor: "var(--brand)", color: "var(--brandInk)", fontWeight: 700,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)",
    transition: "transform 160ms", transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  ghostBtn: {
    display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 46, paddingInline: 20,
    backgroundColor: "transparent", color: "var(--ink)", fontWeight: 600,
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    transition: "border-color 160ms, transform 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  heroArt: {
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)",
    padding: 8, backgroundColor: "var(--surface)",
    boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
  },
  card: {
    height: "100%", display: "flex", flexDirection: "column",
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
  },
  artWrap: { aspectRatio: "280 / 176", overflow: "hidden", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  cardBody: { padding: 20, display: "flex", flexDirection: "column", gap: 8, flexGrow: 1 },
  cardTitle: { fontSize: "1.12rem", fontWeight: 700 },
  cardText: { fontSize: 14, color: "var(--muted)", flexGrow: 1 },
  price: { fontSize: "1.12rem", color: "var(--accent)", paddingTop: 4 },
  moreRow: { display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 24 },
  pillar: {
    height: "100%", padding: 24, backgroundColor: "var(--surface)",
    borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    borderTopWidth: 3, borderTopColor: "var(--accent)",
    display: "grid", gap: 10, alignContent: "start",
  },
  pillarNum: { fontSize: "1.8rem", fontWeight: 800, color: "var(--accent)", lineHeight: 1 },
});
