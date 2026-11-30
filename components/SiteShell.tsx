import type { ReactNode } from "react";
import type { Lang } from "@/lib/languages";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { redirectScript } from "@/lib/language-script";
import { SiteHeader, type AppNav } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Analytics } from "@/components/Analytics";

/**
 * The <html> document shared by both root layouts (English and /<lang>/).
 * The header is rendered by each page (through PageFrame) because it depends on
 * the page: app pages add their own nav links, and layouts can't see the page.
 */
export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript(lang) }} />
      </head>
      <body className="flex min-h-screen flex-col">
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}

/** Sticky site header + the page's <main>. */
export function PageFrame({ lang, appNav, children }: { lang: Lang; appNav?: AppNav; children: ReactNode }) {
  return (
    <>
      <SiteHeader lang={lang} appNav={appNav} />
      <main className="flex-1">{children}</main>
    </>
  );
}
