import type { MetadataRoute } from "next";
import { BASE_URL, sitemapPaths } from "@/lib/seo";
import { SITES } from "@/lib/sites";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapPaths(SITES).map((p) => ({ url: BASE_URL + p, changeFrequency: "weekly" as const }));
}
