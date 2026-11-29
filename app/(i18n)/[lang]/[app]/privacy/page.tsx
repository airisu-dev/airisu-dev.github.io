import { PrivacyPage, privacyMetadata } from "@/components/pages/AppPage";
import { toApp, toLang, type AppParams } from "@/lib/params";

export async function generateMetadata({ params }: { params: AppParams }) {
  const p = await params;
  return privacyMetadata(toApp(p.app), toLang(p.lang));
}

export default async function Page({ params }: { params: AppParams }) {
  const p = await params;
  return <PrivacyPage app={toApp(p.app)} lang={toLang(p.lang)} />;
}
