import type { Metadata } from "next";
import type { Lang } from "@/lib/languages";
import { compileMdx, readEntry } from "@/lib/content";
import { pageMetadata, SITE_NAME } from "@/lib/site";
import { mdxComponents } from "@/components/mdx";
import { PageFrame } from "@/components/SiteShell";

type HomeData = { intro: string };

export function homeMetadata(lang: Lang): Metadata {
  const { data } = readEntry<HomeData>("home", lang);
  return pageMetadata({ lang, path: "/", title: SITE_NAME, description: data.intro });
}

export async function HomePage({ lang }: { lang: Lang }) {
  const { data, body } = readEntry<HomeData>("home", lang);
  const Content = await compileMdx(body);
  return (
    <PageFrame lang={lang}>
      <section className="mx-auto max-w-[1080px] px-4 pt-20 pb-14 sm:px-6 sm:pt-28 sm:pb-20">
        <h1 className="m-0 max-w-[760px] font-display text-[clamp(32px,9vw,76px)] leading-[1.02] font-semibold tracking-[-0.03em] wrap-break-word hyphens-auto">
          {data.intro}
        </h1>
      </section>
      <section className="mx-auto max-w-[1080px] px-4 pb-24 sm:px-6 sm:pb-[120px]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-6">
          <Content components={mdxComponents(lang)} />
        </div>
      </section>
    </PageFrame>
  );
}
