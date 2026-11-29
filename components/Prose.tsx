import type { ReactNode } from "react";

/**
 * The page's text column: shared by the MDX body, the report form and the hero's text
 * (PageHero), so their left edges line up at every width.
 */
export const COLUMN = "mx-auto max-w-3xl px-4 sm:px-6";

/** Readable column for MDX bodies; styles live under .prose-site in globals.css. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className={`${COLUMN} pt-12 pb-24 sm:pt-16 sm:pb-[120px]`}>
      <article className="prose prose-site max-w-none wrap-break-word">{children}</article>
    </div>
  );
}
