// Runs after `next build` on out/: report redirect pages, sitemap.xml, .nojekyll.
// Usage: bun scripts/postbuild.mjs
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, OUT, SITE_URL, DEFAULT_LANG, LANGS, APPS, localizePath, walk, urlPathOf } from './site.mjs';

if (!fs.existsSync(path.join(OUT, 'index.html'))) {
  console.error('postbuild: out/index.html not found - run `next build` first.');
  process.exit(1);
}

const write = (rel, text) => {
  const abs = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text, 'utf8');
};

// ---------- Report redirects: /<lang>/<app>/report/ -> Tally form ----------
// The old Jekyll site rendered these (layout: null, no lang) once per language via Polyglot.
let reports = 0;
for (const app of APPS) {
  const tplFile = path.join(ROOT, 'scripts', 'templates', `${app}-report.html`);
  const tpl = fs.readFileSync(tplFile, 'utf8').replace(/\r\n?/g, '\n');
  const supportHref = `href="/${app}/"`;
  if (!tpl.includes('<html lang="en">') || !tpl.includes(supportHref)) {
    throw new Error(`postbuild: ${path.relative(ROOT, tplFile)} lacks <html lang="en"> or ${supportHref}`);
  }
  for (const lang of LANGS) {
    const html = tpl
      .replace('<html lang="en">', `<html lang="${lang}">`)
      .split(supportHref)
      .join(`href="${localizePath(`/${app}/`, lang)}"`);
    write(`${localizePath(`/${app}/report/`, lang).slice(1)}index.html`, html);
    reports++;
  }
}

// ---------- sitemap.xml ----------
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
  `postbuild: ${reports} report redirects, sitemap.xml with ${entries.length} URLs (${bases.length} pages x languages), .nojekyll present.`,
);
