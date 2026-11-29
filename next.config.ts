import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // Plain static files for GitHub Pages; /micmate/ -> micmate/index.html.
    // `next dev` runs without `output: "export"`: with it, the dev server throws
    // 'Page "/(i18n)/[lang]/page" is missing param ... in "generateStaticParams()"'
    // (500 or a logged error) for any URL that matches a dynamic route but isn't in
    // generateStaticParams, e.g. /nope/ or /ja/nope/, instead of the 404 that
    // dynamicParams = false gives. A catch-all route can't catch those (/[lang] beats
    // /[...rest]) and proxy/middleware isn't allowed with export. Without the export
    // flag, dev serves global-not-found with a 404, like out/404.html. `next build`
    // is unchanged, so it still enforces the static-export rules.
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
    trailingSlash: true,
    images: { unoptimized: true },
    experimental: {
      // Two root layouts ((en) and (i18n)/[lang]) -> app/global-not-found.tsx is the 404.
      globalNotFound: true,
    },
  };
}
