import type { Lang } from "@/lib/languages";
import { appInfo, type AppId } from "@/lib/site";
import { AppIcon } from "@/components/AppIcon";
import { AppStoreButton } from "@/components/AppStoreButton";
import { COLUMN } from "@/components/Prose";

/**
 * Dark band at the top of support, privacy and report pages. Its text sits in the same
 * column as the body below (COLUMN). The app icon goes above the title below lg; from lg
 * the gutter has room (>= 128px) and it hangs there, right edge 32px left of the text
 * (right: 100% + 8px, past the 24px padding), top aligned with the title (pt-[72px]).
 */
export function PageHero({
  app,
  lang,
  title,
  lede,
  appStore = true,
}: {
  app?: AppId;
  lang: Lang;
  title: string;
  lede?: string;
  /** Show the App Store button when the app has a listing. */
  appStore?: boolean;
}) {
  const appStoreUrl = app && appStore ? appInfo[app].appStoreUrl : undefined;
  return (
    <section className="bg-night text-white">
      <div className={`${COLUMN} relative flex flex-col gap-6 pt-14 pb-12 sm:gap-8 sm:pt-[72px] sm:pb-16`}>
        {/* Explicit width: an absolutely placed box with only `right` set has no room
            of its own, and img's max-width:100% would shrink the icon to 0px. */}
        {app && (
          <div className="w-[88px] lg:absolute lg:top-[72px] lg:right-[calc(100%+8px)]">
            <AppIcon app={app} variant="hero" />
          </div>
        )}
        <div className="flex min-w-0 flex-col gap-4">
          <h1 className="m-0 font-display text-[clamp(24px,6.4vw,45px)] leading-[1.05] font-semibold tracking-[-0.03em] wrap-break-word hyphens-auto">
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
