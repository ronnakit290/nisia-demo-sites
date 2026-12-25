import * as stylex from "@stylexjs/stylex";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/ui";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import {
  DISH_CATEGORIES,
  RESTAURANT_PAGE_TITLES,
  REST_COPY,
  REST_DISHES,
  restaurantBaseJsonLd,
  restaurantNav,
} from "@/sites/restaurant/content";
import { MenuClient } from "@/sites/restaurant/MenuClient";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "menu", RESTAURANT_PAGE_TITLES.menu);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const menuJsonLd = {
    "@type": "Menu",
    name: REST_COPY.menuTitle[lang],
    url: `${BASE_URL}${pathOf(lang, "restaurant", "menu")}`,
    hasMenuSection: DISH_CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
      "@type": "MenuSection",
      name: c.label[lang],
      hasMenuItem: REST_DISHES.filter((d) => d.category === c.id).map((d) => ({
        "@type": "MenuItem",
        name: d.name[lang],
        description: d.short[lang],
        offers: {
          "@type": "Offer",
          price: d.price,
          priceCurrency: "THB",
        },
      })),
    })),
  };

  return (
    <SiteShell lang={lang} site="restaurant" page="menu" nav={restaurantNav(lang)}>
      <JsonLd data={[restaurantBaseJsonLd(lang, "menu"), menuJsonLd]} />
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.wrap)}>
          <h1 {...stylex.props(s.h1)}>{REST_COPY.menuTitle[lang]}</h1>
          <p {...stylex.props(s.lead)}>{REST_COPY.menuLead[lang]}</p>
        </div>
      </header>
      <Section>
        <MenuClient lang={lang} />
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
