import { ReportPage, reportMetadata } from "@/components/pages/ReportPage";

export const metadata = reportMetadata("micmate", "en");

export default function Page() {
  return <ReportPage app="micmate" lang="en" />;
}
