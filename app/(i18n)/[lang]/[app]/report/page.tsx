import { ReportPage, reportMetadata } from "@/components/pages/ReportPage";
import { toApp, toLang, type AppParams } from "@/lib/params";

export async function generateMetadata({ params }: { params: AppParams }) {
  const p = await params;
  return reportMetadata(toApp(p.app), toLang(p.lang));
}

export default async function Page({ params }: { params: AppParams }) {
  const p = await params;
  return <ReportPage app={toApp(p.app)} lang={toLang(p.lang)} />;
}
