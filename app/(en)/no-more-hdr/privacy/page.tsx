import { PrivacyPage, privacyMetadata } from "@/components/pages/AppPage";

export const metadata = privacyMetadata("no-more-hdr", "en");

export default function Page() {
  return <PrivacyPage app="no-more-hdr" lang="en" />;
}
