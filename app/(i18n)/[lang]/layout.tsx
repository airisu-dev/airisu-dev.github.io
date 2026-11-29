import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import { SiteShell } from "@/components/SiteShell";
import { prefixedLanguages } from "@/lib/languages";
import { SITE_ICONS, SITE_URL } from "@/lib/site";
import { toLang, type LangParams } from "@/lib/params";

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLanguages.map((lang) => ({ lang }));
}

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), icons: SITE_ICONS };

/** Root layout for /<lang>/ pages (every language except English). */
export default async function LocalizedLayout({ children, params }: { children: ReactNode; params: LangParams }) {
  const lang = toLang((await params).lang);
  return <SiteShell lang={lang}>{children}</SiteShell>;
}
