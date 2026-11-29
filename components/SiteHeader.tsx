import { languageNames, localizePath, type Lang } from "@/lib/languages";
import { languageLinkScript } from "@/lib/language-script";
import { appInfo, SITE_NAME, type AppId } from "@/lib/site";
import { strings } from "@/lib/strings";
import { GlobeIcon } from "@/components/icons";

/** Which app page is showing; app pages get Home / Privacy Policy / Report a problem links. */
export type AppNav = { app: AppId; current: "home" | "privacy" | "report" };

export function SiteHeader({ lang, appNav }: { lang: Lang; appNav?: AppNav }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ground/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-x-4 px-4 sm:px-6 lg:flex-nowrap">
        <a
          href={localizePath("/", lang)}
          className="order-1 flex h-13 flex-none items-center gap-2.5 font-display text-lg sm:h-16 font-semibold text-ink no-underline hover:text-amber-ink"
        >
          {SITE_NAME}
        </a>
        {appNav && <AppLinks lang={lang} {...appNav} />}
        {/* languageLinkScript adds ?next=<this page> to the href before hydration. */}
        <a
          href={localizePath("/language/", lang)}
          data-language-link=""
          suppressHydrationWarning
          className="order-2 flex min-h-10 min-w-0 items-center gap-2 rounded-[10px] border border-line bg-surface px-3 text-[14px] font-medium sm:min-h-11 sm:px-3.5 sm:text-[15px] text-ink no-underline hover:text-amber-ink lg:order-3"
        >
          <GlobeIcon />
          <span className="truncate">{languageNames[lang]}</span>
        </a>
        <script dangerouslySetInnerHTML={{ __html: languageLinkScript }} />
      </div>
    </header>
  );
}

/**
 * Below lg: a second header row (full bleed, scrolls sideways if the labels don't fit).
 * lg and up: inline after the logo, as tabs whose amber underline sits on the header border.
 */
function AppLinks({ lang, app, current }: AppNav & { lang: Lang }) {
  const t = strings[lang];
  const links = [
    { key: "home", label: t.home, href: `/${app}/` },
    { key: "privacy", label: t.privacy, href: `/${app}/privacy/` },
    { key: "report", label: t.report, href: `/${app}/report/` },
  ] as const;
  return (
    <nav
      aria-label={appInfo[app].name}
      data-app-nav=""
      className="order-3 -mx-4 w-[calc(100%+2rem)] overflow-x-auto border-t border-line px-1 [scrollbar-width:none] sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-3 lg:order-2 lg:mx-0 lg:mr-auto lg:ml-6 lg:w-auto lg:border-t-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {/* Below lg the three links share the row and long labels (ru, de, pt-BR) wrap
          onto two lines at word boundaries, so none is pushed off-screen. */}
      <ul className="m-0 flex list-none p-0 lg:gap-1">
        {links.map(({ key, label, href }) => {
          const isCurrent = key === current;
          return (
            <li key={key} className="flex flex-auto lg:flex-none">
              <a
                href={localizePath(href, lang)}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex min-h-11 w-full items-center justify-center px-2 py-1.5 text-center text-[14px] leading-tight font-medium no-underline sm:text-[15px] lg:h-16 lg:w-auto lg:px-3 lg:py-0 lg:whitespace-nowrap ${
                  isCurrent
                    ? "text-ink shadow-[inset_0_-2px_0_var(--color-amber)]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
