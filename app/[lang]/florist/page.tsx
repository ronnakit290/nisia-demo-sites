import { Camera, Flower2, Ribbon } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Grid, Section } from "@/components/ui";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { FLORIST_COPY, FLORIST_PRODUCTS, FLORIST_STEPS, FLORIST_ZONES } from "@/sites/florist/content";
import { FloristCatalogue, FloristHeroCta, FloristScheduleAndOrder } from "@/sites/florist/FloristClient";
import { Banner, Photo } from "@/components/Photo";
import { image } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "florist");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("florist");

  const jsonLd = {
    "@type": "Florist",
    name: site.name[lang],
    description: site.summary[lang],
    url: `${BASE_URL}${pathOf(lang, "florist")}`,
    telephone: FLORIST_COPY.phoneValue[lang],
    email: FLORIST_COPY.emailValue[lang],
    priceRange: "THB 500-5000",
    address: {
      "@type": "PostalAddress",
      streetAddress: FLORIST_COPY.addressValue[lang],
      addressCountry: "TH",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: FLORIST_COPY.productsTitle[lang],
      itemListElement: FLORIST_PRODUCTS.map((p) => ({
        "@type": "Offer",
        price: p.price,
        priceCurrency: "THB",
        itemOffered: {
          "@type": "Product",
          name: p.name[lang],
          description: p.short[lang],
        },
      })),
    },
  };

  return (
    <SiteShell lang={lang} site="florist">
      <JsonLd data={jsonLd} />

      {/* Botanical arch hero */}
      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.heroWrap)}>
          <div className="rise" {...stylex.props(s.heroText)}>
            <span {...stylex.props(s.eyebrow)}>{FLORIST_COPY.eyebrow[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{FLORIST_COPY.heroTitle[lang]}</h1>
            <p {...stylex.props(s.lead)}>{FLORIST_COPY.heroLead[lang]}</p>
            <FloristHeroCta lang={lang} />
            <ul {...stylex.props(s.promises)}>
              <li {...stylex.props(s.promise)}><Flower2 size={18} aria-hidden /> {FLORIST_COPY.badgeFresh[lang]}</li>
              <li {...stylex.props(s.promise)}><Camera size={18} aria-hidden /> {FLORIST_COPY.badgePhoto[lang]}</li>
              <li {...stylex.props(s.promise)}><Ribbon size={18} aria-hidden /> {FLORIST_COPY.badgeRibbon[lang]}</li>
            </ul>
          </div>
          <div className="rise" {...stylex.props(s.archWrap)}>
            <div {...stylex.props(s.archFrame)}>
              <Photo src={image("florist", "hero")} alt={SCENE_ALT.florist.hero[lang]} w={1280} h={720} eager round />
            </div>
          </div>
        </div>
      </section>

      <Banner src={image("florist", "banner")} alt={SCENE_ALT.florist.banner[lang]} />

      <Section id="products" title={FLORIST_COPY.productsTitle[lang]} lead={FLORIST_COPY.productsLead[lang]}>
        <FloristCatalogue lang={lang} />
      </Section>

      <Section id="schedule" title={FLORIST_COPY.scheduleTitle[lang]} lead={FLORIST_COPY.scheduleLead[lang]}>
        <FloristScheduleAndOrder lang={lang} />
      </Section>

      <Section id="guide" title={FLORIST_COPY.guideTitle[lang]} lead={FLORIST_COPY.guideLead[lang]}>
        <Grid min={240}>
          {FLORIST_STEPS.map((st) => (
            <div key={st.num} className="reveal">
              <article {...stylex.props(s.stepCard)}>
                <span {...stylex.props(s.stepNum)}>{st.num}</span>
                <h3 {...stylex.props(s.stepTitle)}>{st.title[lang]}</h3>
                <p {...stylex.props(s.stepBody)}>{st.body[lang]}</p>
              </article>
            </div>
          ))}
        </Grid>
      </Section>

      <Section id="contact" title={FLORIST_COPY.contactTitle[lang]} lead={FLORIST_COPY.contactLead[lang]}>
        <Photo src={image("florist", "atelier-shelf")} alt={SCENE_ALT.florist.space[lang]} round styles={s.space} />
        <div {...stylex.props(s.contactGrid)}>
          <div {...stylex.props(s.infoCard)}>
            <dl {...stylex.props(s.infoList)}>
              <div {...stylex.props(s.infoRow)}>
                <dt {...stylex.props(s.infoKey)}>{FLORIST_COPY.addressLabel[lang]}</dt>
                <dd {...stylex.props(s.infoVal)}>{FLORIST_COPY.addressValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.infoRow)}>
                <dt {...stylex.props(s.infoKey)}>{FLORIST_COPY.hoursLabel[lang]}</dt>
                <dd {...stylex.props(s.infoVal)}>{FLORIST_COPY.hoursValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.infoRow)}>
                <dt {...stylex.props(s.infoKey)}>{FLORIST_COPY.phoneLabel[lang]}</dt>
                <dd {...stylex.props(s.infoVal)}>{FLORIST_COPY.phoneValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.infoRow)}>
                <dt {...stylex.props(s.infoKey)}>{FLORIST_COPY.emailLabel[lang]}</dt>
                <dd {...stylex.props(s.infoVal)}>{FLORIST_COPY.emailValue[lang]}</dd>
              </div>
            </dl>
          </div>

          <div {...stylex.props(s.infoCard)}>
            <h3 {...stylex.props(s.zoneTitle)}>{FLORIST_COPY.zonesTitle[lang]}</h3>
            <div {...stylex.props(s.zoneList)}>
              {FLORIST_ZONES.map((z, i) => (
                <div key={i} {...stylex.props(s.zoneRow)}>
                  <div>
                    <strong>{z.name[lang]}</strong>
                    <p {...stylex.props(s.zoneNote)}>{z.note[lang]}</p>
                  </div>
                  <span {...stylex.props(s.zoneFee)}>{z.fee[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  space: { maxWidth: 640, marginInline: "auto", marginBlockEnd: 24 },
  hero: {
    paddingTop: { default: 56, "@media (max-width: 760px)": 36 },
    paddingBottom: { default: 64, "@media (max-width: 760px)": 40 },
    paddingInline: 20,
    backgroundImage: "radial-gradient(circle at 80% 25%, #f2e1f4 0%, transparent 45%), radial-gradient(circle at 12% 85%, #fbe8f0 0%, transparent 42%)",
    borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)",
  },
  heroWrap: {
    maxWidth: 1120, marginInline: "auto", display: "grid", gap: 40, alignItems: "center",
    gridTemplateColumns: { default: "1.15fr 0.85fr", "@media (max-width: 820px)": "1fr" },
  },
  heroText: { display: "grid", gap: 18, justifyItems: "start" },
  eyebrow: {
    display: "inline-block", paddingBlock: 5, paddingInline: 14, borderRadius: 999,
    backgroundColor: "#efe4f8", color: "var(--brand)", fontWeight: 700, fontSize: 13,
  },
  h1: { fontSize: "clamp(2rem, 4.8vw, 3.4rem)", letterSpacing: "-0.02em", color: "var(--ink)" },
  lead: { fontSize: "1.05rem", color: "var(--muted)", maxWidth: 560 },
  promises: { display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 6 },
  promise: {
    paddingBlock: 6, paddingInline: 12, borderRadius: 999,
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    fontSize: 13, fontWeight: 600,
  },
  archWrap: { display: "flex", justifyContent: "center" },
  archFrame: {
    width: "min(360px, 86vw)", aspectRatio: "420 / 500",
    padding: 12, borderRadius: "220px 220px 32px 32px",
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    boxShadow: "0 24px 60px rgba(91,63,140,0.14)",
  },
  stepCard: {
    height: "100%", padding: 24, borderRadius: 24,
    backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)",
    display: "grid", gap: 10, alignContent: "start",
  },
  stepNum: { fontSize: "2rem", fontWeight: 800, color: "var(--accent)", lineHeight: 1 },
  stepTitle: { fontSize: "1.15rem" },
  stepBody: { color: "var(--muted)", fontSize: 14 },
  contactGrid: { display: "grid", gap: 20, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 780px)": "1fr" } },
  infoCard: { padding: 24, borderRadius: 24, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 14 },
  infoList: { display: "grid", gap: 12, margin: 0 },
  infoRow: { display: "grid", gap: 2, paddingBottom: 10, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  infoKey: { fontSize: 13, color: "var(--muted)" },
  infoVal: { margin: 0, fontWeight: 600 },
  zoneTitle: { fontSize: "1.1rem" },
  zoneList: { display: "grid", gap: 10 },
  zoneRow: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: 12, borderRadius: 14, backgroundColor: "var(--bg)" },
  zoneNote: { fontSize: 12, color: "var(--muted)" },
  zoneFee: { fontWeight: 700, color: "var(--brand)", whiteSpace: "nowrap" },
});
