// Runs after `next build` on out/: sitemap.xml (without the noindex /report/ pages), .nojekyll check.
// Usage: bun scripts/postbuild.mjs
import fs from 'node:fs';
import path from 'node:path';
import { OUT, SITE_URL, DEFAULT_LANG, LANGS, localizePath, walk, urlPathOf } from './site.mjs';

if (!fs.existsSync(path.join(OUT, 'index.html'))) {
  console.error('postbuild: out/index.html not found - run `next build` first.');
  process.exit(1);
}

const write = (rel, text) => {
  const abs = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text, 'utf8');
};

// ---------- sitemap.xml ----------
// /report/ pages are noindex (an embedded Tally form), so they stay out of the sitemap.
const EXCLUDE = [/^\/404\//, /^\/_not-found\//, /\/report\/$/];
const pages = walk(OUT)
  .filter((f) => path.basename(f) === 'index.html')
  .map(urlPathOf)
  .filter((u) => !EXCLUDE.some((re) => re.test(u)));
const pageSet = new Set(pages);

const prefixRe = new RegExp(`^/(${LANGS.filter((l) => l !== DEFAULT_LANG).join('|')})(/.*)$`);
const basePath = (u) => u.match(prefixRe)?.[2] ?? u;
const bases = [...new Set(pages.map(basePath))].sort();

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const entries = [];
for (const base of bases) {
  const variants = LANGS.map((lang) => [lang, localizePath(base, lang)]).filter(([, u]) => pageSet.has(u));
  const alternates = variants.map(([lang, u]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${xmlEscape(SITE_URL + u)}"/>`);
  if (pageSet.has(base)) alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEscape(SITE_URL + base)}"/>`);
  for (const [, u] of variants) {
    entries.push(`  <url>\n    <loc>${xmlEscape(SITE_URL + u)}</loc>\n${alternates.join('\n')}\n  </url>`);
  }
}
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  entries.join('\n') +
  '\n</urlset>\n';
write('sitemap.xml', sitemap);
if (entries.length !== pages.length) throw new Error(`postbuild: sitemap has ${entries.length} entries for ${pages.length} pages`);

// ---------- .nojekyll (copied from public/; GitHub Pages must not run Jekyll on _next/) ----------
if (!fs.existsSync(path.join(OUT, '.nojekyll'))) {
  throw new Error('postbuild: out/.nojekyll missing - is public/.nojekyll in the repo?');
}

console.log(
  `postbuild: sitemap.xml with ${entries.length} URLs (${bases.length} pages x languages), .nojekyll present.`,
);
