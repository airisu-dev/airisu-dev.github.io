import { HomePage, homeMetadata } from "@/components/pages/HomePage";
import { toLang, type LangParams } from "@/lib/params";

export async function generateMetadata({ params }: { params: LangParams }) {
  return homeMetadata(toLang((await params).lang));
}

export default async function Page({ params }: { params: LangParams }) {
  return <HomePage lang={toLang((await params).lang)} />;
}
