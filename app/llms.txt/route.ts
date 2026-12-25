import { LANGS } from "@/lib/i18n";
import { BASE_URL, pathOf } from "@/lib/seo";
import { SITES } from "@/lib/sites";

export const dynamic = "force-static";

export function GET() {
  const body = [
    "# Nisia Studio demo websites",
    "",
    "> Seven sample business websites in Thai, English and Chinese. Every business, price and listing is fictional. Forms do not send data.",
    "",
    ...SITES.flatMap((s) => [
      `## ${s.name.en} (${s.category.en})`,
      `${s.summary.en}. ${s.summary.th}`,
      "",
      ...LANGS.flatMap((lang) => s.pages.map((p) => `- [${s.name[lang]}${p ? ` / ${p}` : ""} (${lang})](${BASE_URL}${pathOf(lang, s.id, p)})`)),
      ...LANGS.map((lang) => `- [${s.name[lang]} dashboard demo (${lang})](${BASE_URL}${pathOf(lang, s.id, "dashboard")})`),
      "",
    ]),
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
