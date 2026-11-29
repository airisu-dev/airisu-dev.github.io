import { LanguagePage, languageMetadata } from "@/components/pages/LanguagePage";
import { toLang, type LangParams } from "@/lib/params";

export async function generateMetadata({ params }: { params: LangParams }) {
  return languageMetadata(toLang((await params).lang));
}

export default async function Page({ params }: { params: LangParams }) {
  return <LanguagePage lang={toLang((await params).lang)} />;
}
