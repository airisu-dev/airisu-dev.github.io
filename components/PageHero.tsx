import type { Lang } from "@/lib/languages";
import { appInfo, type AppId } from "@/lib/site";
import { AppIcon } from "@/components/AppIcon";
import { AppStoreButton } from "@/components/AppStoreButton";

/** Dark band at the top of support and privacy pages. */
export function PageHero({ app, lang, title, lede }: { app?: AppId; lang: Lang; title: string; lede?: string }) {
  const appStoreUrl = app ? appInfo[app].appStoreUrl : undefined;
  return (
    <section className="bg-night text-white">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-start gap-6 px-4 pt-14 pb-12 sm:gap-8 sm:px-6 sm:pt-[72px] sm:pb-16">
        {app && <AppIcon app={app} variant="hero" />}
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4">
          <h1 className="m-0 font-display text-[clamp(30px,8vw,56px)] leading-[1.05] font-semibold tracking-[-0.03em] wrap-break-word hyphens-auto">
            {title}
          </h1>
          {lede && <p className="m-0 max-w-[640px] text-lg leading-[1.6] text-night-text">{lede}</p>}
          {appStoreUrl && (
            <div className="flex flex-wrap gap-2.5 pt-2">
              <AppStoreButton href={appStoreUrl} lang={lang} tone="amber" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
