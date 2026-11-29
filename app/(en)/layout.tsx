import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_ICONS, SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), icons: SITE_ICONS };

/** Root layout for English pages, served at the site root. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
