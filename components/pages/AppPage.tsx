import type { Metadata } from "next";
import type { Lang } from "@/lib/languages";
import { compileMdx, readEntry } from "@/lib/content";
import { appTitle, pageMetadata, type AppId } from "@/lib/site";
import { strings } from "@/lib/strings";
import { mdxComponents } from "@/components/mdx";
import { PageHero } from "@/components/PageHero";
import { Prose } from "@/components/Prose";
import { PageFrame } from "@/components/SiteShell";

type SupportData = { title: string; description?: string };

export function supportMetadata(app: AppId, lang: Lang): Metadata {
  const { data } = readEntry<SupportData>(`${app}/support`, lang);
  return pageMetadata({ lang, path: `/${app}/`, title: data.title, description: data.description });
}

/** "MicMate: Privacy Policy"; built from the UI strings, not the MDX (it has no front matter). */
function privacyTitle(app: AppId, lang: Lang): string {
  return appTitle(app, strings[lang].privacy, lang);
}

export function privacyMetadata(app: AppId, lang: Lang): Metadata {
  return pageMetadata({ lang, path: `/${app}/privacy/`, title: privacyTitle(app, lang) });
}

/** /<app>/ : support and FAQ. */
export async function SupportPage({ app, lang }: { app: AppId; lang: Lang }) {
  const { data, body } = readEntry<SupportData>(`${app}/support`, lang);
  const Content = await compileMdx(body);
  return (
    <PageFrame lang={lang} appNav={{ app, current: "home" }}>
      <PageHero app={app} lang={lang} title={data.title} lede={data.description} />
      <Prose>
        <Content components={mdxComponents(lang)} />
      </Prose>
    </PageFrame>
  );
}

/** /<app>/privacy/ : privacy policy. */
export async function PrivacyPage({ app, lang }: { app: AppId; lang: Lang }) {
  const { body } = readEntry(`${app}/privacy`, lang);
  const Content = await compileMdx(body);
  return (
    <PageFrame lang={lang} appNav={{ app, current: "privacy" }}>
      <PageHero app={app} lang={lang} title={privacyTitle(app, lang)} />
      <Prose>
        <Content components={mdxComponents(lang)} />
      </Prose>
    </PageFrame>
  );
}
