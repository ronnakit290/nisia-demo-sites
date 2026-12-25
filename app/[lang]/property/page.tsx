import { Hero3D } from "@/components/hero3d/Hero3D";
import * as stylex from "@stylexjs/stylex";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { LinkButton, Section } from "@/components/ui";
import { AGENCY_INFO, PROPERTIES, PT, buildPropertyJsonLd } from "@/sites/property/content";
import { PropertyExplorer } from "@/sites/property/PropertyExplorer";
import { Banner, Photo } from "@/components/Photo";
import { image } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "property");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("property");
  const jsonLd = buildPropertyJsonLd(lang, site.name[lang], site.summary[lang], `${BASE_URL}${pathOf(lang, "property")}`);

  const totalCount = PROPERTIES.length;
  const homeCount = PROPERTIES.filter((p) => p.type === "house" || p.type === "townhouse").length;
  const condoCount = PROPERTIES.filter((p) => p.type === "condo").length;
  const landCount = PROPERTIES.filter((p) => p.type === "land").length;

  return (
    <SiteShell lang={lang} site="property">
      <JsonLd data={jsonLd} />

      {/* Modern Architectural Portal Hero (distinct from Hotel's arched editorial hero) */}
      <section {...stylex.props(s.hero)}>
        <div {...stylex.props(s.heroInner)}>
          <div className={`rise ${stylex.props(s.heroCopy).className ?? ""}`}>
            <span {...stylex.props(s.heroBadge)}>{PT.heroBadge[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{PT.heroTitle[lang]}</h1>
            <p {...stylex.props(s.heroLead)}>{PT.heroLead[lang]}</p>
            <div {...stylex.props(s.heroActions)}>
              <LinkButton href="#listings">{PT.ctaExplore[lang]}</LinkButton>
              <a href="#calendar" {...stylex.props(s.heroGhostBtn)}>{PT.ctaSchedule[lang]}</a>
            </div>
          </div>
          <div className={`rise ${stylex.props(s.heroArt).className ?? ""}`}>
            <Hero3D site="property" lang={lang} label={SCENE_ALT.property.hero[lang]}>
              <Photo src={image("property", "hero")} alt={SCENE_ALT.property.hero[lang]} w={1280} h={720} eager round />
            </Hero3D>
          </div>
        </div>

        {/* Inventory Snapshot Strip */}
        <div {...stylex.props(s.kpiStrip)}>
          <div {...stylex.props(s.kpiCell)}>
            <strong {...stylex.props(s.kpiVal)}>{totalCount}</strong>
            <span {...stylex.props(s.kpiLabel)}>{PT.statTotal[lang]}</span>
          </div>
          <div {...stylex.props(s.kpiCell)}>
            <strong {...stylex.props(s.kpiVal)}>{homeCount}</strong>
            <span {...stylex.props(s.kpiLabel)}>{PT.statHomes[lang]}</span>
          </div>
          <div {...stylex.props(s.kpiCell)}>
            <strong {...stylex.props(s.kpiVal)}>{condoCount}</strong>
            <span {...stylex.props(s.kpiLabel)}>{PT.statCondo[lang]}</span>
          </div>
          <div {...stylex.props(s.kpiCell)}>
            <strong {...stylex.props(s.kpiVal)}>{landCount}</strong>
            <span {...stylex.props(s.kpiLabel)}>{PT.statLand[lang]}</span>
          </div>
        </div>
      </section>

      <Banner src={image("property", "banner")} alt={SCENE_ALT.property.banner[lang]} />

      {/* Searchable Listings + Detail Dialog + Open House Calendar + Viewing FormDialog */}
      <PropertyExplorer lang={lang} />

      {/* Process & Fictional Agency Contact */}
      <Section id="about" title={PT.processTitle[lang]} lead={PT.processLead[lang]}>
        <Photo src={image("property", "clubhouse-park")} alt={SCENE_ALT.property.space[lang]} round styles={s.space} />
        <div {...stylex.props(s.aboutGrid)}>
          <div {...stylex.props(s.stepList)}>
            {PT.steps.map((st) => (
              <div key={st.num} className={`reveal ${stylex.props(s.stepCard).className ?? ""}`}>
                <span {...stylex.props(s.stepNum)}>{st.num}</span>
                <div>
                  <h3 {...stylex.props(s.stepTitle)}>{st.title[lang]}</h3>
                  <p {...stylex.props(s.stepDesc)}>{st.desc[lang]}</p>
                </div>
              </div>
            ))}
          </div>

          <aside className={`reveal ${stylex.props(s.contactCard).className ?? ""}`}>
            <h3 {...stylex.props(s.contactTitle)}>{PT.contactTitle[lang]}</h3>
            <dl {...stylex.props(s.contactDl)}>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.contactDt)}>{PT.addressLabel[lang]}</dt>
                <dd {...stylex.props(s.contactDd)}>{AGENCY_INFO.address[lang]}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.contactDt)}>{PT.phoneLabel[lang]}</dt>
                <dd {...stylex.props(s.contactDd)}>{AGENCY_INFO.phone}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.contactDt)}>{PT.emailLabel[lang]}</dt>
                <dd {...stylex.props(s.contactDd)}>{AGENCY_INFO.email}</dd>
              </div>
              <div {...stylex.props(s.contactRow)}>
                <dt {...stylex.props(s.contactDt)}>{PT.hoursLabel[lang]}</dt>
                <dd {...stylex.props(s.contactDd)}>{AGENCY_INFO.hours[lang]}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  space: { maxWidth: 640, marginInline: "auto", marginBlockEnd: 24 },
  hero: {
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    backgroundImage: "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
    backgroundSize: "36px 36px",
    paddingTop: { default: 56, "@media (max-width: 760px)": 36 },
    paddingBottom: 28,
    paddingInline: 20,
    borderBottomWidth: 3,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--accent)",
  },
  heroInner: {
    maxWidth: 1180,
    marginInline: "auto",
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1.2fr) minmax(0, 0.8fr)", "@media (max-width: 860px)": "1fr" },
    gap: { default: 36, "@media (max-width: 860px)": 24 },
    alignItems: "center",
  },
  heroCopy: { display: "grid", gap: 16 },
  heroBadge: {
    justifySelf: "start",
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: "0.04em",
    paddingBlock: 5,
    paddingInline: 12,
    borderRadius: 6,
    backgroundColor: "rgba(16,185,129,0.2)",
    color: "#6ee7b7",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(16,185,129,0.45)",
  },
  h1: {
    fontSize: "clamp(1.85rem, 4vw, 2.9rem)",
    fontWeight: 800,
    letterSpacing: "-0.025em",
    lineHeight: 1.2,
    color: "#ffffff",
  },
  heroLead: { fontSize: "1.02rem", color: "#cbd5e1", maxWidth: 580 },
  heroActions: { display: "flex", flexWrap: "wrap", gap: 12 },
  heroGhostBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
    paddingInline: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(248,250,252,0.45)",
    color: "#f8fafc",
    fontWeight: 600,
    backgroundColor: { default: "rgba(255,255,255,0.06)", ":hover": "rgba(255,255,255,0.14)" },
    transition: "background-color 160ms, transform 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  heroArt: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(148,163,184,0.28)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
  },
  kpiStrip: {
    maxWidth: 1180,
    marginInline: "auto",
    marginTop: 28,
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: 12,
  },
  kpiCell: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "rgba(148,163,184,0.22)",
    borderRadius: 10,
    paddingBlock: 12,
    paddingInline: 16,
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 10,
  },
  kpiVal: { fontSize: "1.55rem", fontWeight: 800, color: "#6ee7b7", fontVariantNumeric: "tabular-nums" },
  kpiLabel: { fontSize: 13, color: "#cbd5e1" },
  aboutGrid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1.35fr) minmax(0, 0.85fr)", "@media (max-width: 820px)": "1fr" },
    gap: 24,
    alignItems: "start",
  },
  stepList: { display: "grid", gap: 12 },
  stepCard: {
    display: "flex",
    gap: 16,
    alignItems: "flex-start",
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    borderRadius: 12,
    padding: 18,
  },
  stepNum: {
    flexShrink: 0,
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
    fontVariantNumeric: "tabular-nums",
  },
  stepTitle: { fontSize: "1.05rem", marginBottom: 4 },
  stepDesc: { fontSize: 14, color: "var(--muted)" },
  contactCard: {
    backgroundColor: "#0f172a",
    color: "#f8fafc",
    borderRadius: 14,
    padding: 24,
    display: "grid",
    gap: 16,
  },
  contactTitle: { fontSize: "1.15rem", color: "#ffffff" },
  contactDl: { margin: 0, display: "grid", gap: 12 },
  contactRow: {
    display: "grid",
    gap: 2,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomStyle: "dashed",
    borderBottomColor: "rgba(148,163,184,0.3)",
  },
  contactDt: { fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em" },
  contactDd: { margin: 0, fontWeight: 600, overflowWrap: "anywhere", color: "#f1f5f9" },
});
