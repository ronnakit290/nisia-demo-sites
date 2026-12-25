import { asLang, l } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { FloristDashboard } from "@/sites/florist/dashboard/FloristDashboard";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "florist", "dashboard", l("แดชบอร์ด", "Dashboard", "后台看板"));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  return <FloristDashboard lang={lang} />;
}
