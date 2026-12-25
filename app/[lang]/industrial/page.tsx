import { Hero3D } from "@/components/hero3d/Hero3D";
import * as stylex from "@stylexjs/stylex";
import { asLang, money } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { INDUSTRIAL_TEXT } from "@/sites/industrial/content";
import { OfficeMapArt } from "@/sites/industrial/Artwork";
import { IndustrialCatalogClient, IndustrialSurveyClient } from "@/sites/industrial/Interactive";
import { Banner, Photo } from "@/components/Photo";
import { HeroBackdrop, heroStage } from "@/components/HeroBackdrop";
import { image, itemImage } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "industrial");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("industrial");
  const T = INDUSTRIAL_TEXT;


  const jsonLd = [
    {
      "@type": "LocalBusiness",
      name: site.name[lang],
      description: site.summary[lang],
      telephone: T.contact.phone,
      email: T.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: T.contact.address[lang],
        addressCountry: "TH",
      },
      openingHours: "Mo-Sa 08:30-17:30",
    },
    {
      "@type": "ItemList",
      name: T.catalog.title[lang],
      itemListElement: T.items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          sku: item.sku,
          name: item.name[lang],
          description: item.spec[lang],
          offers: {
            "@type": "Offer",
            priceCurrency: "THB",
            price: item.refPrice,
          },
        },
      })),
    },
  ];

  return (
    <SiteShell lang={lang} site="industrial">
      <JsonLd data={jsonLd} />

      {/* Hero: Dark industrial blueprint split */}
      <section {...stylex.props(s.hero, heroStage)}>
        <HeroBackdrop src={image("industrial", "backdrop")} tone="#14324a" into="#0e2334" />
        <div {...stylex.props(s.hazard)} aria-hidden="true" />
        <div {...stylex.props(s.heroWrap)}>
          <div className={`rise ${stylex.props(s.heroCopy).className ?? ""}`}>
            <span {...stylex.props(s.badge)}>{T.hero.badge[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{T.hero.title[lang]}</h1>
            <p {...stylex.props(s.heroLead)}>{T.hero.lead[lang]}</p>
            <div {...stylex.props(s.heroActions)}>
              <a href="#catalog" {...stylex.props(s.ctaPrimary)}>{T.hero.ctaQuote[lang]}</a>
              <a href="#survey" {...stylex.props(s.ctaGhost)}>{T.hero.ctaSurvey[lang]}</a>
            </div>
          </div>
          <div className={`rise ${stylex.props(s.heroArt).className ?? ""}`}>
            <Hero3D site="industrial" lang={lang} label={SCENE_ALT.industrial.hero[lang]}>
              <Photo src={image("industrial", "hero")} alt={SCENE_ALT.industrial.hero[lang]} w={1280} h={720} eager round />
            </Hero3D>
          </div>
        </div>
        <div {...stylex.props(s.metricStrip)}>
          <div {...stylex.props(s.metricInner)}>
            {T.hero.metrics.map((m) => (
              <div key={m.value} {...stylex.props(s.metricCell)}>
                <strong {...stylex.props(s.metricNum)}>{m.value}</strong>
                <span {...stylex.props(s.metricLabel)}>{m.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Banner src={image("industrial", "banner")} alt={SCENE_ALT.industrial.banner[lang]} />

      {/* 01 About */}
      <section id="about" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.secIdx)}>{T.about.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.about.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.about.lead[lang]}</p>
            </div>
          </div>
          <div {...stylex.props(s.pillarGrid)}>
            {T.about.pillars.map((p) => (
              <article key={p.code} className={`reveal ${stylex.props(s.pillar).className ?? ""}`}>
                <span {...stylex.props(s.codeTag)}>{p.code}</span>
                <h3 {...stylex.props(s.h3)}>{p.title[lang]}</h3>
                <p {...stylex.props(s.muted)}>{p.body[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 02 Projects */}
      <section id="projects" {...stylex.props(s.sectionAlt)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.secIdx)}>{T.projects.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.projects.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.projects.lead[lang]}</p>
            </div>
          </div>
          <div {...stylex.props(s.projectGrid)}>
            {T.projects.items.map((pr) => (
              <article key={pr.id} className={`reveal ${stylex.props(s.projCard).className ?? ""}`}>
                <Photo src={itemImage("industrial", pr.id)} alt={pr.title[lang]} />
                <div {...stylex.props(s.projBody)}>
                  <div {...stylex.props(s.projMeta)}>
                    <span {...stylex.props(s.codeTag)}>{pr.code}</span>
                    <span>{pr.year} · {T.projects.durationLabel[lang]} {pr.duration[lang]}</span>
                  </div>
                  <h3 {...stylex.props(s.h3)}>{pr.title[lang]}</h3>
                  <p {...stylex.props(s.sector)}>{pr.sector[lang]}</p>
                  <dl {...stylex.props(s.projDl)}>
                    <div><dt {...stylex.props(s.dt)}>{T.projects.scopeLabel[lang]}</dt><dd {...stylex.props(s.dd)}>{pr.scope[lang]}</dd></div>
                    <div><dt {...stylex.props(s.dt)}>{T.projects.resultLabel[lang]}</dt><dd {...stylex.props(s.dd)}>{pr.result[lang]}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Catalogue */}
      <section id="catalog" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.secIdx)}>{T.catalog.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.catalog.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.catalog.lead[lang]}</p>
            </div>
          </div>
          <IndustrialCatalogClient lang={lang} />
          {/* Compact server-readable reference table for indexing */}
          <noscript>
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>{T.catalog.title[lang]}</th>
                  <th>{T.catalog.refPrice[lang]}</th>
                </tr>
              </thead>
              <tbody>
                {T.items.map((it) => (
                  <tr key={it.id}>
                    <td>{it.sku}</td>
                    <td>{it.name[lang]} — {it.spec[lang]}</td>
                    <td>{money(it.refPrice, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </noscript>
        </div>
      </section>

      {/* 04 Site Survey Calendar */}
      <section id="survey" {...stylex.props(s.sectionAlt)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.secIdx)}>{T.survey.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.survey.title[lang]}</h2>
              <p {...stylex.props(s.lead)}>{T.survey.lead[lang]}</p>
            </div>
          </div>
          <IndustrialSurveyClient lang={lang} />
        </div>
      </section>

      {/* 05 Contact */}
      <section id="contact" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.secHead)}>
            <span {...stylex.props(s.secIdx)}>{T.contact.index}</span>
            <div>
              <h2 {...stylex.props(s.h2)}>{T.contact.title[lang]}</h2>
            </div>
          </div>
          <div {...stylex.props(s.contactGrid)}>
            <dl {...stylex.props(s.contactList)}>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.dt)}>{T.contact.addressLabel[lang]}</dt>
                <dd {...stylex.props(s.ddStrong)}>{T.contact.address[lang]}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.dt)}>{T.contact.phoneLabel[lang]}</dt>
                <dd {...stylex.props(s.ddStrong)}>{T.contact.phone}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.dt)}>{T.contact.emailLabel[lang]}</dt>
                <dd {...stylex.props(s.ddStrong)}>{T.contact.email}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.dt)}>{T.contact.hoursLabel[lang]}</dt>
                <dd {...stylex.props(s.ddStrong)}>{T.contact.hours[lang]}</dd>
              </div>
            </dl>
            <OfficeMapArt title={T.contact.mapTitle[lang]} lang={lang} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

const s = stylex.create({
  hero: { position: "relative", backgroundColor: "#14324a", color: "#ffffff", overflow: "hidden" },
  hazard: { height: 6, backgroundImage: "repeating-linear-gradient(-45deg, #f2a20c 0, #f2a20c 14px, #101820 14px, #101820 28px)" },
  heroWrap: {
    maxWidth: 1140,
    marginInline: "auto",
    paddingInline: 20,
    paddingBlock: { default: 56, "@media (max-width: 700px)": 36 },
    display: "grid",
    gap: 32,
    gridTemplateColumns: { default: "minmax(0, 1.05fr) minmax(0, 1fr)", "@media (max-width: 860px)": "1fr" },
    alignItems: "center",
  },
  heroCopy: { display: "grid", gap: 16 },
  badge: {
    justifySelf: "start",
    paddingBlock: 4,
    paddingInline: 10,
    backgroundColor: "rgba(8,18,28,0.82)",
    borderLeftWidth: 3,
    borderLeftStyle: "solid",
    borderLeftColor: "#f2a20c",
    color: "#f2a20c",
    fontFamily: "ui-monospace, monospace",
    fontSize: 12,
    letterSpacing: "0.04em",
  },
  h1: { fontSize: "clamp(1.9rem, 4.2vw, 3rem)", fontWeight: 800, lineHeight: 1.18 },
  heroLead: { color: "rgba(255,255,255,0.82)", maxWidth: 520, fontSize: 16 },
  heroActions: { display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 },
  ctaPrimary: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 46,
    paddingInline: 22,
    backgroundColor: "#f2a20c",
    color: "#101820",
    fontWeight: 800,
    transition: "transform 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  ctaGhost: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 46,
    paddingInline: 22,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(255,255,255,0.55)",
    color: "#ffffff",
    fontWeight: 700,
    transition: "background-color 160ms",
    backgroundColor: { default: "transparent", ":hover": "rgba(255,255,255,0.1)" },
  },
  heroArt: { minWidth: 0 },
  metricStrip: { backgroundColor: "#0e2334", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "rgba(255,255,255,0.14)" },
  metricInner: {
    maxWidth: 1140,
    marginInline: "auto",
    paddingInline: 20,
    display: "grid",
    gridTemplateColumns: { default: "repeat(4, 1fr)", "@media (max-width: 700px)": "repeat(2, 1fr)" },
  },
  metricCell: {
    paddingBlock: 18,
    paddingInline: 12,
    borderRightWidth: 1,
    borderRightStyle: "solid",
    borderRightColor: "rgba(255,255,255,0.1)",
    display: "grid",
    gap: 2,
  },
  metricNum: { fontSize: "clamp(1.4rem, 3vw, 2rem)", fontFamily: "ui-monospace, monospace", color: "#f2a20c" },
  metricLabel: { fontSize: 13, color: "rgba(255,255,255,0.78)" },
  section: { paddingBlock: { default: 68, "@media (max-width: 700px)": 44 }, paddingInline: 20 },
  sectionAlt: {
    paddingBlock: { default: 68, "@media (max-width: 700px)": 44 },
    paddingInline: 20,
    backgroundColor: "#e8edf2",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: "var(--line)",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  wrap: { maxWidth: 1140, marginInline: "auto" },
  secHead: { display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 },
  secIdx: {
    flexShrink: 0,
    fontFamily: "ui-monospace, monospace",
    fontWeight: 800,
    fontSize: 14,
    paddingBlock: 4,
    paddingInline: 8,
    backgroundColor: "var(--brand)",
    color: "var(--accent)",
    marginTop: 6,
  },
  h2: { fontSize: "clamp(1.5rem, 3.2vw, 2.2rem)", fontWeight: 800, marginBottom: 6 },
  h3: { fontSize: "1.1rem", fontWeight: 700 },
  lead: { color: "var(--muted)", maxWidth: 660 },
  muted: { color: "var(--muted)", fontSize: 14 },
  pillarGrid: { display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))" },
  pillar: {
    padding: 22,
    backgroundColor: "var(--surface)",
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 4,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--brand)",
    display: "grid",
    gap: 8,
  },
  codeTag: { fontFamily: "ui-monospace, monospace", fontSize: 12, fontWeight: 700, color: "var(--brand)", backgroundColor: "#e8edf2", paddingBlock: 2, paddingInline: 6, justifySelf: "start" },
  projectGrid: { display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" },
  projCard: { backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "flex", flexDirection: "column" },
  projBody: { padding: 18, display: "grid", gap: 8 },
  projMeta: { display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "var(--muted)" },
  sector: { fontSize: 13, color: "var(--brand)", fontWeight: 600 },
  projDl: { margin: 0, display: "grid", gap: 6, paddingTop: 8, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "var(--line)", fontSize: 13 },
  dt: { color: "var(--muted)", fontSize: 12 },
  dd: { margin: 0 },
  ddStrong: { margin: 0, fontWeight: 600 },
  contactGrid: {
    display: "grid",
    gap: 24,
    gridTemplateColumns: { default: "minmax(0, 1fr) minmax(0, 1fr)", "@media (max-width: 780px)": "1fr" },
    alignItems: "center",
  },
  contactList: {
    margin: 0,
    display: "grid",
    gap: 14,
    padding: 22,
    backgroundColor: "var(--surface)",
    borderTopWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderLeftWidth: 4,
    borderTopStyle: "solid", borderRightStyle: "solid", borderBottomStyle: "solid", borderLeftStyle: "solid",
    borderTopColor: "var(--line)", borderRightColor: "var(--line)", borderBottomColor: "var(--line)", borderLeftColor: "var(--accent)",
  },
  contactRow: { display: "grid", gap: 2 },
});
