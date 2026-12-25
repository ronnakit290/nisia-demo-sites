import { BizDashboard } from "@/components/dash/BizDashboard";
import { asLang, l } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { ServicesDashboard } from "@/sites/services/dashboard/ServicesDashboard";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "services", "dashboard", l("แดชบอร์ด", "Dashboard", "后台看板"));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  return <BizDashboard lang={lang} site="services" board={<ServicesDashboard lang={lang} />} />;
}
