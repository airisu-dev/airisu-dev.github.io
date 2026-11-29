import { languageNames, localizePath, type Lang } from "@/lib/languages";
import { SITE_NAME } from "@/lib/site";
import { GlobeIcon } from "@/components/icons";

export function SiteHeader({ lang }: { lang: Lang }) {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex h-16 max-w-[1080px] items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href={localizePath("/", lang)}
          className="flex items-center gap-2.5 font-display text-lg font-semibold text-ink no-underline hover:text-amber-ink"
        >
          <span aria-hidden="true" className="size-3.5 flex-none rounded-full bg-amber shadow-[0_0_0_4px_var(--color-amber-soft)]" />
          {SITE_NAME}
        </a>
        <a
          href={localizePath("/language/", lang)}
          className="flex min-h-11 min-w-0 items-center gap-2 rounded-[10px] border border-line bg-surface px-3.5 text-[15px] font-medium text-ink no-underline hover:text-amber-ink"
        >
          <GlobeIcon />
          <span className="truncate">{languageNames[lang]}</span>
        </a>
      </nav>
    </header>
  );
}
