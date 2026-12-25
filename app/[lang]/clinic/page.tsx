import { Hero3D } from "@/components/hero3d/Hero3D";
import * as stylex from "@stylexjs/stylex";
import { asLang, money } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { getSite } from "@/lib/sites";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { CLINIC_TEXT } from "@/sites/clinic/content";
import { DoctorAvatar, ServiceIcon } from "@/sites/clinic/Artwork";
import { ClinicBookingClient, ClinicBookQuickButton, ClinicPriceTableClient } from "@/sites/clinic/Interactive";
import { Banner, Photo } from "@/components/Photo";
import { HeroBackdrop, heroStage } from "@/components/HeroBackdrop";
import { image, itemImage } from "@/lib/dash/assets";
import { SCENE_ALT } from "@/lib/dash/alt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "clinic");
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const site = getSite("clinic");
  const T = CLINIC_TEXT;


  const jsonLd = {
    "@type": "MedicalClinic",
    name: site.name[lang],
    description: site.summary[lang],
    telephone: T.visit.phone,
    email: T.visit.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: T.visit.address[lang],
      addressCountry: "TH",
    },
    openingHours: "Mo-Sa 10:00-19:30",
    availableService: T.services.items.map((sv) => ({
      "@type": "MedicalProcedure",
      name: sv.name[lang],
      description: sv.summary[lang],
      offers: {
        "@type": "Offer",
        priceCurrency: "THB",
        price: sv.price,
      },
    })),
    employee: T.doctors.items.map((dr) => ({
      "@type": "Physician",
      name: dr.name[lang],
      description: dr.focus[lang],
    })),
  };

  return (
    <SiteShell lang={lang} site="clinic">
      <JsonLd data={jsonLd} />

      {/* Hero: Soft editorial blush + arch artwork */}
      <section {...stylex.props(s.hero, heroStage)}>
        <HeroBackdrop src={image("clinic", "backdrop")} tone="#fdf7f5" />
        <div {...stylex.props(s.heroWrap)}>
          <div className={`rise ${stylex.props(s.heroText).className ?? ""}`}>
            <span {...stylex.props(s.pillTag)}>{T.hero.eyebrow[lang]}</span>
            <h1 {...stylex.props(s.h1)}>{T.hero.title[lang]}</h1>
            <p {...stylex.props(s.heroLead)}>{T.hero.lead[lang]}</p>
            <div {...stylex.props(s.heroActions)}>
              <a href="#booking" {...stylex.props(s.ctaPrimary)}>{T.hero.ctaBook[lang]}</a>
              <a href="#prices" {...stylex.props(s.ctaSoft)}>{T.hero.ctaPrices[lang]}</a>
            </div>
            <ul {...stylex.props(s.highlights)}>
              {T.hero.highlights.map((h) => (
                <li key={h.en} {...stylex.props(s.highlightPill)}>· {h[lang]}</li>
              ))}
            </ul>
          </div>
          <div className={`rise ${stylex.props(s.heroMedia).className ?? ""}`}>
            <Hero3D site="clinic" lang={lang} label={SCENE_ALT.clinic.hero[lang]}>
              <Photo src={image("clinic", "hero")} alt={SCENE_ALT.clinic.hero[lang]} w={1280} h={720} eager round />
            </Hero3D>
          </div>
        </div>
      </section>

      <Banner src={image("clinic", "banner")} alt={SCENE_ALT.clinic.banner[lang]} />

      {/* Services */}
      <section id="services" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.centeredHead)}>
            <span {...stylex.props(s.eyebrow)}>{T.services.eyebrow[lang]}</span>
            <h2 {...stylex.props(s.h2)}>{T.services.title[lang]}</h2>
            <p {...stylex.props(s.lead)}>{T.services.lead[lang]}</p>
          </div>
          <div {...stylex.props(s.serviceGrid)}>
            {T.services.items.map((sv) => (
              <article key={sv.id} className={`reveal ${stylex.props(s.serviceCard).className ?? ""}`}>
                <Photo src={itemImage("clinic", sv.id)} alt={sv.name[lang]} round />
                <div {...stylex.props(s.svcTop)}>
                  <ServiceIcon kind={sv.icon} title={sv.name[lang]} />
                  <span {...stylex.props(s.svcCat)}>{T.categories[sv.category][lang]}</span>
                </div>
                <h3 {...stylex.props(s.h3)}>{sv.name[lang]}</h3>
                <p {...stylex.props(s.svcDesc)}>{sv.summary[lang]}</p>
                <div {...stylex.props(s.svcMeta)}>
                  <span>{sv.durationMin} {T.services.durationUnit[lang]}</span>
                  <strong {...stylex.props(s.svcPrice)}>{money(sv.price, lang)}</strong>
                </div>
                <ClinicBookQuickButton lang={lang} serviceId={sv.id} label={T.services.bookThis[lang]} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fictional Doctors */}
      <section id="doctors" {...stylex.props(s.sectionTint)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.centeredHead)}>
            <span {...stylex.props(s.eyebrow)}>{T.doctors.eyebrow[lang]}</span>
            <h2 {...stylex.props(s.h2)}>{T.doctors.title[lang]}</h2>
            <p {...stylex.props(s.lead)}>{T.doctors.lead[lang]}</p>
          </div>
          <div {...stylex.props(s.doctorGrid)}>
            {T.doctors.items.map((dr, i) => (
              <article key={dr.id} className={`reveal ${stylex.props(s.doctorCard).className ?? ""}`}>
                <DoctorAvatar accent={dr.accent} title={dr.name[lang]} variant={i} />
                <div {...stylex.props(s.docInfo)}>
                  <h3 {...stylex.props(s.h3)}>{dr.name[lang]}</h3>
                  <p {...stylex.props(s.docRole)}>{dr.role[lang]}</p>
                  <span {...stylex.props(s.docLic)}>{dr.license[lang]}</span>
                  <p {...stylex.props(s.docFocus)}>{dr.focus[lang]}</p>
                  <dl {...stylex.props(s.docMeta)}>
                    <div {...stylex.props(s.docRow)}>
                      <dt {...stylex.props(s.dt)}>{T.doctors.daysLabel[lang]}</dt>
                      <dd {...stylex.props(s.dd)}>{dr.workDaysLabel[lang]}</dd>
                    </div>
                    <div {...stylex.props(s.docRow)}>
                      <dt {...stylex.props(s.dt)}>{T.doctors.langLabel[lang]}</dt>
                      <dd {...stylex.props(s.dd)}>{dr.languages[lang]}</dd>
                    </div>
                  </dl>
                  <ClinicBookQuickButton lang={lang} doctorId={dr.id} label={T.doctors.chooseDoctor[lang]} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Price List */}
      <section id="prices" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.centeredHead)}>
            <span {...stylex.props(s.eyebrow)}>{T.prices.eyebrow[lang]}</span>
            <h2 {...stylex.props(s.h2)}>{T.prices.title[lang]}</h2>
            <p {...stylex.props(s.lead)}>{T.prices.lead[lang]}</p>
          </div>
          <ClinicPriceTableClient lang={lang} />
        </div>
      </section>

      {/* Booking Calendar */}
      <section id="booking" {...stylex.props(s.sectionTint)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.centeredHead)}>
            <span {...stylex.props(s.eyebrow)}>{T.booking.eyebrow[lang]}</span>
            <h2 {...stylex.props(s.h2)}>{T.booking.title[lang]}</h2>
            <p {...stylex.props(s.lead)}>{T.booking.lead[lang]}</p>
          </div>
          <ClinicBookingClient lang={lang} />
        </div>
      </section>

      {/* Visit & Disclaimer */}
      <section id="visit" {...stylex.props(s.section)}>
        <div {...stylex.props(s.wrap)}>
          <div {...stylex.props(s.centeredHead)}>
            <span {...stylex.props(s.eyebrow)}>{T.visit.eyebrow[lang]}</span>
            <h2 {...stylex.props(s.h2)}>{T.visit.title[lang]}</h2>
          </div>
          <Photo src={image("clinic", "lounge-tea")} alt={SCENE_ALT.clinic.space[lang]} round styles={s.space} />
          <div {...stylex.props(s.visitCard)}>
            <dl {...stylex.props(s.visitDl)}>
              <div><dt {...stylex.props(s.dt)}>{T.visit.addressLabel[lang]}</dt><dd {...stylex.props(s.ddStrong)}>{T.visit.address[lang]}</dd></div>
              <div><dt {...stylex.props(s.dt)}>{T.visit.hoursLabel[lang]}</dt><dd {...stylex.props(s.ddStrong)}>{T.visit.hours[lang]}</dd></div>
              <div><dt {...stylex.props(s.dt)}>{T.visit.phoneLabel[lang]}</dt><dd {...stylex.props(s.ddStrong)}>{T.visit.phone}</dd></div>
              <div><dt {...stylex.props(s.dt)}>{T.visit.emailLabel[lang]}</dt><dd {...stylex.props(s.ddStrong)}>{T.visit.email}</dd></div>
              <div><dt {...stylex.props(s.dt)}>{T.visit.parkingLabel[lang]}</dt><dd {...stylex.props(s.ddStrong)}>{T.visit.parking[lang]}</dd></div>
            </dl>
            <p {...stylex.props(s.medicalNotice)}>{T.visit.medicalDisclaimer[lang]}</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

const s = stylex.create({
  space: { maxWidth: 640, marginInline: "auto", marginBlockStart: 24 },
  hero: {
    backgroundImage: "radial-gradient(circle at 82% 20%, #f5dfd6 0%, #fdf7f5 52%, #fdf7f5 100%)",
    paddingBlock: { default: 64, "@media (max-width: 700px)": 40 },
    paddingInline: 20,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "var(--line)",
  },
  heroWrap: {
    maxWidth: 1100,
    marginInline: "auto",
    display: "grid",
    gap: 36,
    gridTemplateColumns: { default: "minmax(0, 1.15fr) minmax(0, 0.85fr)", "@media (max-width: 840px)": "1fr" },
    alignItems: "center",
  },
  heroText: { display: "grid", gap: 18 },
  pillTag: {
    justifySelf: "start",
    paddingBlock: 6,
    paddingInline: 14,
    borderRadius: 999,
    backgroundColor: "#f7e7e2",
    color: "var(--brand)",
    fontSize: 13,
    fontWeight: 600,
  },
  h1: { fontSize: "clamp(1.9rem, 4.4vw, 3.1rem)", fontWeight: 600, lineHeight: 1.24, color: "var(--ink)", letterSpacing: "-0.01em" },
  heroLead: { fontSize: 16, color: "var(--muted)", maxWidth: 540 },
  heroActions: { display: "flex", flexWrap: "wrap", gap: 12 },
  ctaPrimary: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 48,
    paddingInline: 26,
    borderRadius: 999,
    backgroundColor: "var(--brand)",
    color: "var(--brandInk)",
    fontWeight: 600,
    transition: "transform 160ms",
    transform: { default: "none", ":hover": "translateY(-2px)" },
  },
  ctaSoft: {
    display: "inline-flex",
    alignItems: "center",
    minHeight: 48,
    paddingInline: 26,
    borderRadius: 999,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    backgroundColor: "var(--surface)",
    color: "var(--ink)",
    fontWeight: 600,
  },
  highlights: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 },
  highlightPill: { fontSize: 13, color: "var(--brand)", paddingBlock: 4, paddingInline: 12, borderRadius: 999, borderWidth: 1, borderStyle: "solid", borderColor: "#e9b7a6" },
  heroMedia: { minWidth: 0 },
  section: { paddingBlock: { default: 76, "@media (max-width: 700px)": 48 }, paddingInline: 20 },
  sectionTint: { paddingBlock: { default: 76, "@media (max-width: 700px)": 48 }, paddingInline: 20, backgroundColor: "#f9efeb", borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  wrap: { maxWidth: 1100, marginInline: "auto" },
  centeredHead: { textAlign: "center", display: "grid", gap: 8, justifyItems: "center", marginBottom: 36 },
  eyebrow: { fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: "var(--brand)", textTransform: "uppercase" },
  h2: { fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)", fontWeight: 600 },
  h3: { fontSize: "1.1rem", fontWeight: 600 },
  lead: { color: "var(--muted)", maxWidth: 620 },
  serviceGrid: { display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))" },
  serviceCard: {
    padding: 24,
    borderRadius: 28,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    display: "flex",
    flexDirection: "column",
    gap: 12,
    transition: "transform 180ms, box-shadow 180ms",
    transform: { default: "none", ":hover": "translateY(-3px)" },
    boxShadow: { default: "0 4px 16px rgba(156,74,95,0.04)", ":hover": "0 14px 30px rgba(156,74,95,0.1)" },
  },
  svcTop: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 },
  svcCat: { fontSize: 12, paddingBlock: 4, paddingInline: 10, borderRadius: 999, backgroundColor: "#faf1ee", color: "var(--brand)" },
  svcDesc: { fontSize: 14, color: "var(--muted)", flexGrow: 1 },
  svcMeta: { display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 10, borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: "var(--line)", fontSize: 14, color: "var(--muted)" },
  svcPrice: { color: "var(--brand)", fontSize: 16 },
  doctorGrid: { display: "grid", gap: 22, gridTemplateColumns: "repeat(auto-fill, minmax(min(290px, 100%), 1fr))" },
  doctorCard: {
    padding: 26,
    borderRadius: 30,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    display: "grid",
    gap: 16,
    textAlign: "center",
  },
  docInfo: { display: "grid", gap: 8, justifyItems: "center" },
  docRole: { fontSize: 14, color: "var(--brand)", fontWeight: 600 },
  docLic: { fontSize: 12, color: "var(--muted)", paddingBlock: 2, paddingInline: 10, borderRadius: 999, backgroundColor: "var(--bg)" },
  docFocus: { fontSize: 14, color: "var(--muted)" },
  docMeta: { margin: 0, width: "100%", display: "grid", gap: 6, paddingTop: 10, borderTopWidth: 1, borderTopStyle: "dashed", borderTopColor: "var(--line)", fontSize: 13 },
  docRow: { display: "flex", justifyContent: "space-between", gap: 12 },
  dt: { color: "var(--muted)" },
  dd: { margin: 0, fontWeight: 500 },
  ddStrong: { margin: 0, fontWeight: 600 },
  visitCard: {
    maxWidth: 780,
    marginInline: "auto",
    padding: { default: 32, "@media (max-width: 700px)": 20 },
    borderRadius: 30,
    backgroundColor: "var(--surface)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "var(--line)",
    display: "grid",
    gap: 20,
  },
  visitDl: {
    margin: 0,
    display: "grid",
    gap: 14,
    gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 640px)": "1fr" },
    fontSize: 14,
  },
  medicalNotice: { fontSize: 13, color: "var(--muted)", padding: 14, borderRadius: 16, backgroundColor: "#faf1ee", textAlign: "center" },
});
