import type { Metadata } from "next";
import { languageCaptions, languageNames, languages, localizePath, type Lang } from "@/lib/languages";
import { readEntry } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { languagePickerScript } from "@/lib/language-script";
import { ArrowIcon } from "@/components/icons";
import { PageFrame } from "@/components/SiteShell";

type LanguageData = { title: string };

export function languageMetadata(lang: Lang): Metadata {
  const { data } = readEntry<LanguageData>("language", lang);
  return pageMetadata({ lang, path: "/language/", title: data.title });
}

export function LanguagePage({ lang }: { lang: Lang }) {
  const { data } = readEntry<LanguageData>("language", lang);
  const others = languages.filter((l) => l !== lang);
  return (
    <PageFrame lang={lang}>
      <div className="mx-auto max-w-[1080px] px-4 pt-14 pb-24 sm:px-6 sm:pt-[88px] sm:pb-[120px]">
        <h1 className="m-0 mb-10 font-display text-[clamp(24px,6.4vw,45px)] leading-[1.05] font-semibold tracking-[-0.03em] wrap-break-word sm:mb-12">
          {data.title}
        </h1>
  
        <a
          href={localizePath("/", lang)}
          lang={lang}
          data-lang={lang}
          aria-current="true"
          suppressHydrationWarning
          className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-night px-6 py-6 text-white no-underline hover:text-white sm:px-8 sm:py-7"
        >
          <span className="min-w-0 font-display text-[32px] leading-tight font-semibold wrap-break-word">
            {languageNames[lang]}
          </span>
          <span className="flex min-w-0 items-center gap-2 text-[15px] font-medium text-night-text">
            <span className="wrap-break-word">{languageCaptions[lang]}</span>
            <ArrowIcon />
          </span>
        </a>
  
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-3">
          {others.map((l) => (
            <a
              key={l}
              href={localizePath("/", l)}
              lang={l}
              hrefLang={l}
              data-lang={l}
              suppressHydrationWarning
              className="flex min-h-11 min-w-0 flex-col gap-1.5 rounded-2xl border border-line bg-surface px-6 py-5 text-ink no-underline hover:border-amber hover:text-amber-ink"
            >
              <span className="text-[19px] font-semibold wrap-break-word">{languageNames[l]}</span>
              <span className="text-sm text-subtle wrap-break-word">{languageCaptions[l]}</span>
            </a>
          ))}
        </div>
        {/* languagePickerScript repoints these links at ?next before hydration. */}
        <script dangerouslySetInnerHTML={{ __html: languagePickerScript }} />
      </div>
    </PageFrame>
  );
}
