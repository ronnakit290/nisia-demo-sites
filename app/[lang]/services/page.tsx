import { Hero3D } from "@/components/hero3d/Hero3D";
import * as stylex from "@stylexjs/stylex";
import { asLang, money } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES_TEXT } from "@/sites/services/content";
import { ServiceSelectButton, ServicesWorkspaceClient } from "@/sites/services/Interactive";
import { Banner, Photo } from "@/components/Photo";
import { HeroBackdrop, heroStage } from "@/components/HeroBackdrop";
import { image, itemImage } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "services");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("services");
  const T = SERVICES_TEXT;


  const jsonLd = [
    {
      "@type": "ProfessionalService",
      name: site.name[lang],
      description: site.summary[lang],
      telephone: T.contact.phone,
      email: T.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: T.contact.address[lang],
        addressCountry: "TH",
      },
      openingHours: "Mo-Sa 09:00-18:00",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: T.services.title[lang],
        itemListElement: T.services.items.map((sv) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: sv.name[lang],
            description: sv.desc[lang],
          },
          priceCurrency: "THB",
          price: sv.startPrice,
        })),
      },
    },
    {
      "@type": "HowTo",
      name: T.process.title[lang],
      step: T.process.steps.map((st, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: st.title[lang],
        text: st.body[lang],
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: T.faq.items.map((f) => ({
        "@type": "Question",
        name: f.q[lang],
        acceptedAnswer: {
          "@type": "Answer",
          text: f.a[lang],
        },
      })),
    },
  ];

  return (
    <SiteShell lang={lang} site="services">
      <JsonLd data={jsonLd} />

      {/* Editorial Masthead Hero */}
      <section {...stylex.props(s.hero, heroStage)}>
        <HeroBackdrop src={image("services", "backdrop")} />
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.masthead)}>
            <span>{T.hero.masthead[lang]}</span>
            <span {...stylex.props(s.issueTag)}>{T.hero.issue[lang]}</span>
          </div>
          <div {...stylex.props(s.heroGrid)}>
            <div className={`rise ${stylex.props(s.heroCopy).className ?? ""}`}>
              <h1 {...stylex.props(s.h1)}>{T.hero.title[lang]}</h1>
              <p {...stylex.props(s.heroLead)}>{T.hero.lead[lang]}</p>
              <div {...stylex.props(s.heroActions)}>
                <a href="#pricing" {...stylex.props(s.ctaPrimary)}>{T.hero.ctaRequest[lang]}</a>
                <a href="#calendar" {...stylex.props(s.ctaOutline)}>{T.hero.ctaSchedule[lang]}</a>
              </div>
              <div {...stylex.props(s.contactBar)}>
                <span>{T.contact.phone}</span>
                <span>·</span>
                <span>{T.contact.email}</span>
                <span>·</span>
                <span>{T.contact.hours[lang]}</span>
              </div>
            </div>
            <div className={`rise ${stylex.props(s.heroArt).className ?? ""}`}>
              <Hero3D site="services" lang={lang} label={SCENE_ALT.services.hero[lang]}>
                <Photo src={image("services", "hero")} alt={SCENE_ALT.services.hero[lang]} w={1280} h={720} eager round />
              </Hero3D>
            </div>
          </div>
        </div>
      </section>

      <Banner src={image("services", "banner")} alt={SCENE_ALT.services.banner[lang]} />

      {/* I. Services Editorial Ledger */}
      <section id="services" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.roman)}>{T.services.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.services.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.services.lead[lang]}</p>
            </div>
          </div>
          <div {...stylex.props(s.ledgerList)}>
            {T.services.items.map((sv) => (
              <article key={sv.id} className={`reveal ${stylex.props(s.ledgerItem).className ?? ""}`}>
                <div {...stylex.props(s.itemMain)}>
                  <Photo src={itemImage("services", sv.id)} alt={sv.name[lang]} round styles={s.thumb} />
                  <span {...stylex.props(s.itemCode)}>{sv.code}</span>
                  <div>
                    <h3 {...stylex.props(s.h3)}>{sv.name[lang]}</h3>
                    <p {...stylex.props(s.itemDesc)}>{sv.desc[lang]}</p>
                  </div>
                </div>
                <div {...stylex.props(s.itemSide)}>
                  <div {...stylex.props(s.priceBlock)}>
                    <span {...stylex.props(s.priceMeta)}>{T.services.fromLabel[lang]}</span>
                    <strong {...stylex.props(s.priceNum)}>{money(sv.startPrice, lang)} / {sv.unit[lang]}</strong>
                    <span {...stylex.props(s.priceMeta)}>{T.services.turnaroundLabel[lang]} {sv.turnaroundDays} {T.services.daysUnit[lang]}</span>
                  </div>
                  <ServiceSelectButton docType={sv.docType} label={T.services.requestBtn[lang]} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* II. Estimator & IV. Calendar & FormDialog */}
      <ServicesWorkspaceClient lang={lang} />

      {/* III. 4-Step Process */}
      <section id="process" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.roman)}>{T.process.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.process.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.process.lead[lang]}</p>
            </div>
          </div>
          <Photo src={image("services", "office-lounge")} alt={SCENE_ALT.services.space[lang]} round styles={s.space} />
          <ol {...stylex.props(s.processGrid)}>
            {T.process.steps.map((st) => (
              <li key={st.num} className={`reveal ${stylex.props(s.processStep).className ?? ""}`}>
                <span {...stylex.props(s.stepNum)}>{st.num}</span>
                <h3 {...stylex.props(s.h3)}>{st.title[lang]}</h3>
                <p {...stylex.props(s.itemDesc)}>{st.body[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* V. FAQ */}
      <section id="faq" {...stylex.props(s.sectionAlt)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.roman)}>{T.faq.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.faq.title[lang]}</h2>
            </div>
          </div>
          <div {...stylex.props(s.faqList)}>
            {T.faq.items.map((item) => (
              <details key={item.q.en} {...stylex.props(s.faqItem)}>
                <summary {...stylex.props(s.faqSummary)}>{item.q[lang]}</summary>
                <p {...stylex.props(s.faqAnswer)}>{item.a[lang]}</p>
              </details>
            ))}
          </div>
          <p {...stylex.props(s.officeLine)}>{T.contact.addressLabel[lang]}: {T.contact.address[lang]} · {T.contact.phone} · {T.contact.email}</p>
        </div>
      </section>
    </SiteShell>
  );
}

const s = stylex.create({
  thumb: { width: 96, flexShrink: 0 },
  space: { maxWidth: 640, marginInline: "auto", marginBlockEnd: 24 },
  hero: {
    paddingBlock: { default: 52, "@media (max-width: 700px)": 32 },
    paddingInline: 20,
    backgroundColor: "var(--bg)",
    borderBottomWidth: 3,
    borderBottomStyle: "double",
    borderBottomColor: "var(--brand)",
  },
  wrap: { maxWidth: 1100, marginInline: "auto" },
  masthead: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    paddingBlock: 8,
    borderTopWidth: 2,
    borderTopStyle: "solid",
    borderTopColor: "var(--brand)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: "var(--brand)",
    marginBottom: 28,
  },
  issueTag: { color: "var(--muted)" },
  heroGrid: {
    display: "grid",
    gap: 32,
    gridTemplateColumns: { default: "minmax(0, 1.15fr) minmax(0, 0.85fr)", "@media (max-width: 840px)": "1fr" },
    alignItems: "center",
  },
  heroCopy: { display: "grid", gap: 18 },
  h1: { fontSize: "clamp(1.9rem, 4.1vw, 3rem)", fontWeight: 700, lineHeight: 1.2, color: "var(--ink)" },
  heroLead: { fontSize: 16, color: "var(--muted)", maxWidth: 540 },
  heroActions: { display: "flex", flexWrap: "wrap", gap: 12 },
  ctaPrimary: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 46,
    paddingInline: 22,
    borderRadius: 4,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    fontWeight: 700,
    transition: "transform 150ms",
    transform: { default: "none", ":hover": "translateY(-1px)" },
  },
  ctaOutline: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 46,
    paddingInline: 22,
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--brand)",
    color: "var(--brand)",
    fontWeight: 700,
  },
  contactBar: { display: "flex", flexWrap: "wrap", gap: 10, fontSize: 13, color: "var(--muted)", paddingTop: 8, borderTopWidth: 1, borderTopStyle: "dotted", borderTopColor: "var(--line)" },
  heroArt: { minWidth: 0 },
  section: { paddingBlock: { default: 68, "@media (max-width: 700px)": 44 }, paddingInline: 20 },
  sectionAlt: { paddingBlock: { default: 68, "@media (max-width: 700px)": 44 }, paddingInline: 20, backgroundColor: "#efece2", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)" },
  secHead: { display: "flex", gap: 14, alignItems: "baseline", marginBottom: 28, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)", paddingBottom: 14 },
  roman: { fontSize: "1.4rem", fontWeight: 700, color: "var(--accent)", fontFamily: "Georgia, serif", flexShrink: 0 },
  h2: { fontSize: "clamp(1.45rem, 3.2vw, 2.15rem)", fontWeight: 700, marginBottom: 4 },
  h3: { fontSize: "1.08rem", fontWeight: 700 },
  lead: { color: "var(--muted)", maxWidth: 640 },
  ledgerList: { display: "grid", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--brand)" },
  ledgerItem: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 18,
    paddingBlock: 20,
    paddingInline: 8,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
    transition: "background-color 150ms",
    backgroundColor: { default: "transparent", ":hover": "rgba(201,164,92,0.08)" },
  },
  itemMain: { display: "flex", gap: 14, alignItems: "flex-start", flex: "1 1 320px" },
  itemCode: { fontFamily: "ui-monospace, monospace", fontSize: 12, fontWeight: 700, color: "var(--accent)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--accent)", paddingBlock: 2, paddingInline: 6, marginTop: 2, flexShrink: 0 },
  itemDesc: { fontSize: 14, color: "var(--muted)", marginTop: 4 },
  itemSide: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, marginInlineStart: "auto" },
  priceBlock: { display: "grid", textAlign: "end", gap: 1 },
  priceMeta: { fontSize: 12, color: "var(--muted)" },
  priceNum: { fontSize: 16, color: "var(--brand)" },
  processGrid: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "grid",
    gap: 18,
    gridTemplateColumns: "repeat(auto-fill, minmax(min(240px, 100%), 1fr))",
  },
  processStep: {
    padding: 20,
    backgroundColor: "var(--surface)",
    borderTopWidth: 3, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 1,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--accent)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--line)",
    display: "grid",
    gap: 8,
  },
  stepNum: { fontFamily: "Georgia, serif", fontSize: "1.6rem", fontWeight: 700, color: "var(--brand)" },
  faqList: { display: "grid", gap: 10 },
  faqItem: {
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    paddingInline: 18,
    paddingBlock: 14,
  },
  faqSummary: { cursor: "pointer", fontWeight: 700, fontSize: 15, color: "var(--brand)", listStyle: "none" },
  faqAnswer: { marginTop: 10, fontSize: 14, color: "var(--muted)", paddingTop: 10, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "var(--line)" },
  officeLine: { marginTop: 24, fontSize: 13, color: "var(--muted)", textAlign: "center" },
});
