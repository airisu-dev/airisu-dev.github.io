import { SupportPage, supportMetadata } from "@/components/pages/AppPage";

export const metadata = supportMetadata("micmate", "en");

export default function Page() {
  return <SupportPage app="micmate" lang="en" />;
}
