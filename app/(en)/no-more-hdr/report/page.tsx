import { ReportPage, reportMetadata } from "@/components/pages/ReportPage";

export const metadata = reportMetadata("no-more-hdr", "en");

export default function Page() {
  return <ReportPage app="no-more-hdr" lang="en" />;
}
