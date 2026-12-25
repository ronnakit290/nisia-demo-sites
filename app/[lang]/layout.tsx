import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { HTML_LANG, LANGS, isLang } from "@/lib/i18n";
import { BASE_URL } from "@/lib/seo";
import "../globals.css";
import { Reveal } from "@/components/Reveal";
import { Toaster } from "@/components/Toast";

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));
export const metadata: Metadata = { metadataBase: new URL(BASE_URL) };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={HTML_LANG[lang]} data-scroll-behavior="smooth">
      <body>{children}<Toaster /><Reveal /></body>
    </html>
  );
}
