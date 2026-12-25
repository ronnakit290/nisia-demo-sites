import * as stylex from "@stylexjs/stylex";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/ui";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import {
  RESTAURANT_PAGE_TITLES,
  REST_COPY,
  restaurantBaseJsonLd,
  restaurantNav,
} from "@/sites/restaurant/content";
import { ContactClient } from "@/sites/restaurant/ContactClient";
import { ContactMapArt } from "@/sites/restaurant/RestaurantArt";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "contact", RESTAURANT_PAGE_TITLES.contact);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const contactLd = {
    "@type": "ContactPage",
    name: REST_COPY.contactTitle[lang],
    url: `${BASE_URL}${pathOf(lang, "restaurant", "contact")}`,
    mainEntity: restaurantBaseJsonLd(lang, "contact"),
  };

  return (
    <SiteShell lang={lang} site="restaurant" page="contact" nav={restaurantNav(lang)}>
      <JsonLd data={contactLd} />
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.wrap)}>
          <h1 {...stylex.props(s.h1)}>{REST_COPY.contactTitle[lang]}</h1>
          <p {...stylex.props(s.lead)}>{REST_COPY.contactLead[lang]}</p>
        </div>
      </header>

      <Section>
        <div {...stylex.props(s.grid)}>
          <div {...stylex.props(s.card)}>
            <dl {...stylex.props(s.dl)}>
              <div {...stylex.props(s.row)}>
                <dt {...stylex.props(s.dt)}>{REST_COPY.addressLabel[lang]}</dt>
                <dd {...stylex.props(s.dd)}>{REST_COPY.addressValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.row)}>
                <dt {...stylex.props(s.dt)}>{REST_COPY.phoneLabel[lang]}</dt>
                <dd {...stylex.props(s.dd)}>{REST_COPY.phoneValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.row)}>
                <dt {...stylex.props(s.dt)}>{REST_COPY.emailLabel[lang]}</dt>
                <dd {...stylex.props(s.dd)}>{REST_COPY.emailValue[lang]}</dd>
              </div>
              <div {...stylex.props(s.row)}>
                <dt {...stylex.props(s.dt)}>{REST_COPY.hoursLabel[lang]}</dt>
                <dd {...stylex.props(s.dd)}>
                  <div>{REST_COPY.hoursLunch[lang]}</div>
                  <div>{REST_COPY.hoursDinner[lang]}</div>
                  <div {...stylex.props(s.muted)}>{REST_COPY.hoursClosed[lang]}</div>
                </dd>
              </div>
            </dl>
            <ContactClient lang={lang} />
          </div>

          <div {...stylex.props(s.card)}>
            <div {...stylex.props(s.mapFrame)}>
              <ContactMapArt title={REST_COPY.mapTitle[lang]} />
            </div>
            <h2 {...stylex.props(s.subTitle)}>{REST_COPY.parkingTitle[lang]}</h2>
            <p {...stylex.props(s.muted)}>{REST_COPY.parkingText[lang]}</p>
          </div>
        </div>
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  head: { paddingBlock: 48, paddingInline: 20, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  wrap: { maxWidth: 1120, marginInline: "auto", display: "grid", gap: 10 },
  h1: { fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--ink)" },
  lead: { color: "var(--muted)", maxWidth: 680 },
  grid: { display: "grid", gap: 20, gridTemplateColumns: { default: "1fr 1fr", "@media (max-width: 820px)": "1fr" } },
  card: { padding: 24, backgroundColor: "var(--surface)", borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", display: "grid", gap: 16, alignContent: "start" },
  dl: { display: "grid", gap: 12, margin: 0 },
  row: { display: "grid", gap: 4, paddingBottom: 10, borderBottomWidth: 1, borderBottomStyle: "dashed", borderBottomColor: "var(--line)" },
  dt: { fontSize: 13, color: "var(--muted)" },
  dd: { margin: 0, fontWeight: 600 },
  mapFrame: { borderWidth: 1, borderStyle: "solid", borderColor: "var(--line)", overflow: "hidden" },
  subTitle: { fontSize: "1.15rem", color: "var(--accent)" },
  muted: { color: "var(--muted)", fontSize: 14, fontWeight: 400 },
});
