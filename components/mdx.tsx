import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import { localizePath, type Lang } from "@/lib/languages";
import { AppCard, type AppCardProps } from "@/components/AppCard";

/** Site-root links ("/micmate/privacy/") get the page language's prefix. */
export function localizeHref(href: string | undefined, lang: Lang): string | undefined {
  if (!href) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return localizePath(href, lang);
  return href;
}

/** MDX component overrides for content pages in a given language. */
export function mdxComponents(lang: Lang): MDXComponents {
  return {
    a: ({ href, ...props }: ComponentPropsWithoutRef<"a">) => <a href={localizeHref(href, lang)} {...props} />,
    // Numbered steps render as white cards (see .steps in globals.css).
    ol: ({ className, ...props }: ComponentPropsWithoutRef<"ol">) => (
      <ol className={["steps", className].filter(Boolean).join(" ")} {...props} />
    ),
    AppCard: (props: AppCardProps) => <AppCard {...props} lang={lang} />,
  };
}
