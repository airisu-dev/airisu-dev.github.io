import type { Metadata } from "next";
import { defaultLang, languages, localizePath, type Lang } from "@/lib/languages";
import { strings } from "@/lib/strings";

export const SITE_URL = "https://airisu-dev.github.io";

/** Favicon set in public/ (amber tile, Space Grotesk "a"), linked from every root layout. */
export const SITE_ICONS = {
  icon: [
    { url: "/favicon.ico", sizes: "32x32" },
    { url: "/icon.svg", type: "image/svg+xml" },
  ],
  apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
};
export const SITE_NAME = "airisu.dev";

/**
 * Public analytics IDs, set at build time from repo Variables (see README).
 * Unset (dev, local builds) means no analytics script is rendered.
 */
export const ANALYTICS = {
  /** Firebase web app measurement ID (G-…), sent through GA4 gtag.js. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  /** Amplitude project API key. */
  amplitudeKey: process.env.NEXT_PUBLIC_AMPLITUDE_KEY ?? "",
};
export const CONTACT_EMAIL = "airisu-dev@gmail.com";

export const apps = ["no-more-hdr", "micmate"] as const;
export type AppId = (typeof apps)[number];

export type AppInfo = {
  name: string;
  /** App Store listing; omitted while the app is not released. */
  appStoreUrl?: string;
  /** Tally form behind /<app>/report/ (the id in tally.so/r/<id>). */
  reportFormId: string;
};

export const appInfo: Record<AppId, AppInfo> = {
  "no-more-hdr": { name: "No More HDR", appStoreUrl: "https://apps.apple.com/app/id6820140283", reportFormId: "KYqpBg" },
  micmate: { name: "MicMate", appStoreUrl: "https://apps.apple.com/us/app/micmate/id6839662430", reportFormId: "0VOaXy" },
};

/** The report form as a standalone page on tally.so. */
export function reportFormUrl(app: AppId): string {
  return `https://tally.so/r/${appInfo[app].reportFormId}`;
}

/** The report form for an <iframe>, styled to blend into the page; dynamicHeight needs Tally's embed.js. */
export function reportEmbedUrl(app: AppId): string {
  return `https://tally.so/embed/${appInfo[app].reportFormId}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
}

/** "MicMate: Privacy Policy", "MicMate : Politique de confidentialité", "MicMate：隐私政策". */
export function appTitle(app: AppId, label: string, lang: Lang): string {
  return appInfo[app].name + strings[lang].sep + label;
}

export function isApp(value: string): value is AppId {
  return (apps as readonly string[]).includes(value);
}

/** Absolute URL of a site path ("/micmate/") in a language. */
export function absoluteUrl(path: string, lang: Lang): string {
  return SITE_URL + localizePath(path, lang);
}

/** Shared head tags: canonical, hreflang alternates for all 15 languages, Open Graph. */
export function pageMetadata(opts: {
  lang: Lang;
  path: string;
  title: string;
  description?: string;
  /** Keep the page out of search results (it is also left out of sitemap.xml). */
  noindex?: boolean;
}): Metadata {
  const { lang, path, title, description, noindex } = opts;
  const url = absoluteUrl(path, lang);
  const alternates: Record<string, string> = {};
  for (const l of languages) alternates[l] = absoluteUrl(path, l);
  alternates["x-default"] = absoluteUrl(path, defaultLang);

  return {
    title,
    description,
    ...(noindex && { robots: { index: false } }),
    alternates: { canonical: url, languages: alternates },
    openGraph: {
      siteName: SITE_NAME,
      type: "website",
      url,
      title,
      description,
    },
  };
}
