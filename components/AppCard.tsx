import type { ReactNode } from "react";
import { localizePath, type Lang } from "@/lib/languages";
import { appInfo, isApp } from "@/lib/site";
import { AppIcon } from "@/components/AppIcon";
import { AppStoreButton } from "@/components/AppStoreButton";
import { ArrowIcon } from "@/components/icons";

export type AppCardProps = {
  app: string;
  name: string;
  href: string;
  cta: string;
  children?: ReactNode;
};

export function AppCard({ app, name, href, cta, children, lang }: AppCardProps & { lang: Lang }) {
  const appStoreUrl = isApp(app) ? appInfo[app].appStoreUrl : undefined;
  // With a download button, that becomes the primary (ink) action and "Read about" the outline one.
  const readTone = appStoreUrl
    ? "border border-line bg-surface text-ink hover:border-ink hover:text-ink"
    : "bg-night text-white hover:bg-night-raised hover:text-white";
  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-3xl border border-line bg-surface p-6 sm:p-9">
      {isApp(app) && <AppIcon app={app} />}
      <div className="flex flex-col gap-2.5">
        <h2 className="m-0 font-display text-[30px] font-semibold leading-tight tracking-[-0.02em] wrap-break-word">
          {name}
        </h2>
        <div className="text-base leading-[1.65] text-muted wrap-break-word [&_p]:m-0 [&_p+p]:mt-3">{children}</div>
      </div>
      <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
        {appStoreUrl && <AppStoreButton href={appStoreUrl} lang={lang} tone="ink" />}
        <a
          href={href.startsWith("/") ? localizePath(href, lang) : href}
          className={`inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl px-[18px] py-2 text-[15px] font-semibold no-underline ${readTone}`}
        >
          <span className="wrap-break-word">{cta}</span>
          <ArrowIcon />
        </a>
      </div>
    </article>
  );
}
