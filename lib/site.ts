import type { Metadata } from "next";
import { defaultLang, languages, localizePath, type Lang } from "@/lib/languages";

export const SITE_URL = "https://airisu-dev.github.io";
export const SITE_NAME = "airisu.dev";
export const CONTACT_EMAIL = "airisu-dev@gmail.com";

export const apps = ["no-more-hdr", "micmate"] as const;
export type AppId = (typeof apps)[number];

export type AppInfo = {
  name: string;
  /** App Store listing; omitted while the app is not released. */
  appStoreUrl?: string;
};

export const appInfo: Record<AppId, AppInfo> = {
  "no-more-hdr": { name: "No More HDR", appStoreUrl: "https://apps.apple.com/app/id6820140283" },
  micmate: { name: "MicMate" },
};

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
}): Metadata {
  const { lang, path, title, description } = opts;
  const url = absoluteUrl(path, lang);
  const alternates: Record<string, string> = {};
  for (const l of languages) alternates[l] = absoluteUrl(path, l);
  alternates["x-default"] = absoluteUrl(path, defaultLang);

  return {
    title,
    description,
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
