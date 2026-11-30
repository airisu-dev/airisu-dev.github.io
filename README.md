# airisu-dev.github.io

Support and privacy pages for airisu.dev's iOS apps (No More HDR, MicMate), in 15 languages.
A Next.js static export (`output: "export"`, `trailingSlash: true`) deployed to GitHub Pages
by `.github/workflows/pages.yml` on every push to `main`.

## Commands

Only [Bun](https://bun.sh) is needed; Node.js is not. Next.js runs on Bun's runtime
(`bun --bun next …`), and the scripts in `scripts/` run with `bun`.

```sh
bun install
bun run dev        # dev server at http://localhost:3000
bun run build      # next build -> out/, then scripts/postbuild.mjs
bun run check      # URL and link checks on out/ (run after build)
bun run check:mdx  # compile every content/**/*.mdx
```

`next.config.ts` sets `output: "export"` for everything except `next dev`, so unknown URLs
in dev get the 404 page instead of a "missing param in generateStaticParams()" error.
Static-export restrictions are therefore only enforced by `bun run build`.

`scripts/postbuild.mjs` then writes into `out/`:

- `sitemap.xml`: every page in every language, with hreflang alternates (except the
  noindex `/<app>/report/` pages).
- It also asserts that `out/.nojekyll` exists.

`bun run check` fails if any URL the old Jekyll site served is missing from `out/` (the list
is computed from the last Jekyll commit in git history, so CI checks out with
`fetch-depth: 0`), if an internal `href="/..."` points at a missing file, or if an
`href="#id"` has no matching element.

## Analytics

Page views go to Firebase Analytics (GA4 `gtag.js`) and Amplitude (page views and sessions
only, no session replay), from `components/Analytics.tsx`. The IDs are read at build time:

- `NEXT_PUBLIC_GA_ID`: the Firebase web app's measurement ID (`G-…`)
- `NEXT_PUBLIC_AMPLITUDE_KEY`: the Amplitude project API key

CI takes them from the repo's Actions **Variables** (they are public, so not Secrets).
When they are unset, as in `bun run dev` and local builds, no analytics script is rendered.

## Layout

```
app/(en)/            English pages at the site root
app/(i18n)/[lang]/   the same pages under /<lang>/ for the other 14 languages
components/          layout, page templates, MDX components
lib/languages.ts     language list, names, captions  (also read by scripts/)
lib/site.ts          site URL, app list               (also read by scripts/)
content/home/<lang>.mdx                 home page intro and app cards
content/language/<lang>.mdx             language picker page
content/<app>/support/<lang>.mdx        /<app>/
content/<app>/privacy/<lang>.mdx        /<app>/privacy/ (body only; the title is built in code)
public/              copied as-is (app-ads.txt, robots.txt, .nojekyll)
scripts/             build, postbuild, checks, one-off Jekyll -> MDX converter
```

Language codes are case-sensitive in URLs (`/pt-BR/`, `/zh-Hans/`, `/zh-Hant/`).

## Adding a language

1. Add the code to `languages` in `lib/languages.ts` and fill its entries in
   `languageNames` and `languageCaptions` (TypeScript flags anything missing).
2. Add `content/<section>/<code>.mdx` for every section above (copy `en.mdx` and translate).
3. `bun run build && bun run check && bun run check:mdx`.

Pages, report pages and the sitemap pick the new language up automatically.

## Adding a page

- **New app:** add its id to `apps` in `lib/site.ts`, add `content/<app>/support/*.mdx` and
  `content/<app>/privacy/*.mdx` for all languages, an English route under `app/(en)/<app>/`
  (copy an existing app's), its icon/card in `components/` and `content/home/*.mdx`, and its Tally
  form id (`reportFormId` in `appInfo`) for `/<app>/report/`.
- **Other page:** add an English route in `app/(en)/`, the matching route in
  `app/(i18n)/[lang]/`, and its `content/<section>/<lang>.mdx` files.

`scripts/convert-content.mjs` was the one-off Jekyll -> MDX conversion. It reads the old
Markdown from git history (`OLD_SITE_REF` overrides the commit) and overwrites `content/`,
so don't rerun it once the MDX has been edited.
