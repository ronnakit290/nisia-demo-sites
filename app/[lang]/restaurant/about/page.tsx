import * as stylex from "@stylexjs/stylex";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Grid, Section } from "@/components/ui";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import {
  RESTAURANT_PAGE_TITLES,
  REST_COPY,
  REST_TEAM,
  REST_TIMELINE,
  restaurantBaseJsonLd,
  restaurantNav,
} from "@/sites/restaurant/content";
import { Photo } from "@/components/Photo";
import { itemImage } from "@/lib/dash/assets";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "about", RESTAURANT_PAGE_TITLES.about);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const aboutLd = {
    "@type": "AboutPage",
    name: REST_COPY.aboutTitle[lang],
    url: `${BASE_URL}${pathOf(lang, "restaurant", "about")}`,
    mainEntity: restaurantBaseJsonLd(lang, "about"),
  };

  return (
    <SiteShell lang={lang} site="restaurant" page="about" nav={restaurantNav(lang)}>
      <JsonLd data={aboutLd} />
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.heroGrid)}>
          <div className="rise" {...stylex.props(s.heroText)}>
            <h1 {...stylex.props(s.h1)}>{REST_COPY.aboutTitle[lang]}</h1>
            <p {...stylex.props(s.lead)}>{REST_COPY.aboutLead[lang]}</p>
            <div {...stylex.props(s.ctas)}>
              <Link href={pathOf(lang, "restaurant", "reserve")} {...stylex.props(s.btn)}>
                {REST_COPY.ctaReserve[lang]}
              </Link>
              <Link href={pathOf(lang, "restaurant", "gallery")} {...stylex.props(s.ghost)}>
                {REST_COPY.ctaGallery[lang]}
              </Link>
            </div>
          </div>
          <div className="rise" {...stylex.props(s.artFrame)}>
            <Photo src={itemImage("restaurant", "gl-04")} alt={REST_COPY.aboutArtTitle[lang]} eager />
          </div>
        </div>
      </header>

      <Section title={REST_COPY.timelineTitle[lang]}>
        <div {...stylex.props(s.timeline)}>
          {REST_TIMELINE.map((t) => (
            <div key={t.year} className="reveal">
              <article {...stylex.props(s.tlItem)}>
                <span {...stylex.props(s.year)}>{t.year}</span>
                <div>
                  <h3 {...stylex.props(s.cardTitle)}>{t.title[lang]}</h3>
                  <p {...stylex.props(s.muted)}>{t.text[lang]}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </Section>

      <Section title={REST_COPY.teamTitle[lang]}>
        <Grid min={260}>
          {REST_TEAM.map((m) => (
            <div key={m.initials} className="reveal">
              <article {...stylex.props(s.teamCard)}>
                <span aria-hidden {...stylex.props(s.avatar)}>{m.initials}</span>
                <h3 {...stylex.props(s.cardTitle)}>{m.name[lang]}</h3>
                <span {...stylex.props(s.role)}>{m.role[lang]}</span>
                <p {...stylex.props(s.muted)}>{m.bio[lang]}</p>
              </article>
            </div>
          ))}
        </Grid>
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  head: { paddingBlock: 52, paddingInline: 20, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  heroGrid: { maxWidth: 1120, marginInline: "auto", display: "grid", gap: 32, alignItems: "center", gridTemplateColumns: { default: "1.1fr 0.9fr", "@media (max-width: 820px)": "1fr" } },
  heroText: { display: "grid", gap: 14, justifyItems: "start" },
  h1: { fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--ink)" },
  lead: { color: "var(--muted)", fontSize: "1.02rem" },
  ctas: { display: "flex", flexWrap: "wrap", gap: 10 },
  btn: { display: "inline-flex", alignItems: "center", minHeight: 44, paddingInline: 20, backgroundColor: "var(--brand)", color: "var(--brandInk)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", fontWeight: 700 },
  ghost: { display: "inline-flex", alignItems: "center", minHeight: 44, paddingInline: 20, borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", fontWeight: 600 },
  artFrame: { borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", padding: 8, backgroundColor: "var(--surface)" },
  timeline: { display: "grid", gap: 16 },
  tlItem: { display: "grid", gap: 16, gridTemplateColumns: { default: "96px 1fr", "@media (max-width: 520px)": "1fr" }, padding: 20, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", borderLeftWidth: 3, borderLeftColor: "var(--accent)" },
  year: { fontSize: "1.6rem", fontWeight: 800, color: "var(--accent)", lineHeight: 1.1 },
  cardTitle: { fontSize: "1.1rem", marginBottom: 4 },
  muted: { color: "var(--muted)", fontSize: 14 },
  teamCard: { height: "100%", padding: 22, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 8, alignContent: "start" },
  avatar: { width: 52, height: 52, borderRadius: 999, backgroundColor: "var(--brand)", color: "var(--brandInk)", borderWidth: 2, borderStyle: "solid", borderColor: "var(--accent)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 },
  role: { fontSize: 13, color: "var(--accent)", fontWeight: 600 },
});
