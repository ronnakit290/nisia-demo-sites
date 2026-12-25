import { BizDashboard } from "@/components/dash/BizDashboard";
import { asLang, l } from "@/lib/i18n";
import { siteMetadata } from "@/lib/seo";
import { ClinicDashboard } from "@/sites/clinic/dashboard/ClinicDashboard";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return siteMetadata((await params).lang, "clinic", "dashboard", l("แดชบอร์ด", "Dashboard", "后台看板"));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = asLang((await params).lang);
  return <BizDashboard lang={lang} site="clinic" board={<ClinicDashboard lang={lang} />} />;
}
