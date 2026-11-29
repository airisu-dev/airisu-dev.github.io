import { SupportPage, supportMetadata } from "@/components/pages/AppPage";

export const metadata = supportMetadata("no-more-hdr", "en");

export default function Page() {
  return <SupportPage app="no-more-hdr" lang="en" />;
}
