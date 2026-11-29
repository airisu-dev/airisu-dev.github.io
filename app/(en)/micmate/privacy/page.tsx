import { PrivacyPage, privacyMetadata } from "@/components/pages/AppPage";

export const metadata = privacyMetadata("micmate", "en");

export default function Page() {
  return <PrivacyPage app="micmate" lang="en" />;
}
