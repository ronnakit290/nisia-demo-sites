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
import { ReserveClient } from "@/sites/restaurant/ReserveClient";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "reserve", RESTAURANT_PAGE_TITLES.reserve);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const reserveLd = {
    ...restaurantBaseJsonLd(lang, "reserve"),
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}${pathOf(lang, "restaurant", "reserve")}`,
      },
      result: {
        "@type": "Reservation",
        name: REST_COPY.reserveTitle[lang],
      },
    },
  };

  return (
    <SiteShell lang={lang} site="restaurant" page="reserve" nav={restaurantNav(lang)}>
      <JsonLd data={reserveLd} />
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.wrap)}>
          <h1 {...stylex.props(s.h1)}>{REST_COPY.reserveTitle[lang]}</h1>
          <p {...stylex.props(s.lead)}>{REST_COPY.reserveLead[lang]}</p>
        </div>
      </header>
      <Section>
        <ReserveClient lang={lang} />
      </Section>
    </SiteShell>
  );
}

const s = stylex.create({
  head: { paddingBlock: 48, paddingInline: 20, borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: "var(--line)" },
  wrap: { maxWidth: 1120, marginInline: "auto", display: "grid", gap: 10 },
  h1: { fontSize: "clamp(1.8rem, 4vw, 2.8rem)", color: "var(--ink)" },
  lead: { color: "var(--muted)", maxWidth: 680 },
});
