import type { ReactNode } from "react";
import type { Lang } from "@/lib/languages";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { redirectScript } from "@/lib/language-script";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

/** The <html> document shared by both root layouts (English and /<lang>/). */
export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: redirectScript(lang) }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteHeader lang={lang} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
