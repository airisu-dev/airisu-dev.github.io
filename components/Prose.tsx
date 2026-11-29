import type { ReactNode } from "react";

/** Readable column for MDX bodies; styles live under .prose-site in globals.css. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16 sm:pb-[120px]">
      <article className="prose prose-site max-w-none wrap-break-word">{children}</article>
    </div>
  );
}
