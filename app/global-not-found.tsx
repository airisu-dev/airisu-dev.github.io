import type { Metadata } from "next";
import "./globals.css";
import { inter, spaceGrotesk } from "@/lib/fonts";
import { SITE_ICONS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = { title: `404 · ${SITE_NAME}`, icons: SITE_ICONS };

/** 404 for unmatched URLs (needed because the app has two root layouts). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="flex min-h-screen items-center justify-center px-4">
        <main className="text-center">
          <p className="m-0 font-display text-[clamp(56px,12vw,120px)] leading-none font-semibold tracking-[-0.03em]">404</p>
          <a href="/" className="mt-6 inline-flex items-center gap-2.5 font-display text-lg font-semibold text-ink hover:text-amber-ink">
            {SITE_NAME}
          </a>
        </main>
      </body>
    </html>
  );
}
