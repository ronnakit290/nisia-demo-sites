import * as stylex from "@stylexjs/stylex";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { Section } from "@/components/ui";
import { asLang } from "@/lib/i18n";
import { BASE_URL, pathOf, siteMetadata } from "@/lib/seo";
import {
  RESTAURANT_PAGE_TITLES,
  REST_COPY,
  REST_GALLERY,
  restaurantBaseJsonLd,
  restaurantNav,
} from "@/sites/restaurant/content";
import { GalleryClient } from "@/sites/restaurant/GalleryClient";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "restaurant", "gallery", RESTAURANT_PAGE_TITLES.gallery);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  const galleryLd = {
    "@type": "ImageGallery",
    name: REST_COPY.galleryTitle[lang],
    url: `${BASE_URL}${pathOf(lang, "restaurant", "gallery")}`,
    about: restaurantBaseJsonLd(lang, "gallery"),
    associatedMedia: REST_GALLERY.map((g) => ({
      "@type": "ImageObject",
      name: g.title[lang],
      description: g.caption[lang],
    })),
  };

  return (
    <SiteShell lang={lang} site="restaurant" page="gallery" nav={restaurantNav(lang)}>
      <JsonLd data={galleryLd} />
      <header {...stylex.props(s.head)}>
        <div {...stylex.props(s.wrap)}>
          <h1 {...stylex.props(s.h1)}>{REST_COPY.galleryTitle[lang]}</h1>
          <p {...stylex.props(s.lead)}>{REST_COPY.galleryLead[lang]}</p>
        </div>
      </header>
      <Section>
        <GalleryClient lang={lang} />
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
