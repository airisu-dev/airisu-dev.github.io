import { LanguagePage, languageMetadata } from "@/components/pages/LanguagePage";

export const metadata = languageMetadata("en");

export default function Page() {
  return <LanguagePage lang="en" />;
}
