// Check the built site in out/:
//  1. every URL the old Jekyll site served still exists (computed from git history, so it
//     keeps working after the Jekyll sources are deleted);
//  2. every internal href in out/**/*.html resolves to a file in out/;
//  3. every href="#id" (and "/path/#id") points at an element with that id.
// Usage: bun scripts/check-urls.mjs   (OLD_SITE_REF=<git ref> to pick the old-site snapshot)
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { OUT, SITE_URL, walk, git, jekyllRef } from './site.mjs';

if (!fs.existsSync(path.join(OUT, 'index.html'))) {
  console.error('check: out/index.html not found - run `npm run build` first.');
  process.exit(1);
}

// URLs of the old site that are intentionally not carried over (Jekyll theme CSS/JS).
const DROPPED = new Set(['/assets/css/custom.css', '/assets/js/language-switcher.js']);

// ---------- 1. Old site URL list ----------
const REF = jekyllRef();
const show = (file) => git('show', `${REF}:${file}`).replace(/\r\n?/g, '\n');

const config = show('_config.yml');
const yamlList = (key) => {
  const m = config.match(new RegExp(`^${key}:\\s*\\[([^\\]]*)\\]`, 'm'));
  if (m) return [...m[1].matchAll(/["']?([^"',\s]+)["']?/g)].map((x) => x[1]);
  const block = config.match(new RegExp(`^${key}:\\s*\\n((?:\\s+-.*\\n?)+)`, 'm'));
  return block ? [...block[1].matchAll(/-\s*["']?([^"'\n]+?)["']?\s*$/gm)].map((x) => x[1]) : [];
};
const oldLangs = yamlList('languages');
const defaultLang = config.match(/^default_lang:\s*["']?([^"'\s]+)/m)?.[1] ?? 'en';
const excluded = new Set(yamlList('exclude'));
const plugins = yamlList('plugins');

// Jekyll skips _*, dotfiles, its default excludes and the configured excludes.
const DEFAULT_EXCLUDE = [/^Gemfile/, /^node_modules\//, /^vendor\//, /(^|\/)[._]/];
const sourceFiles = git('ls-tree', '-r', '--name-only', REF)
  .split('\n')
  .filter(Boolean)
  .filter((f) => !DEFAULT_EXCLUDE.some((re) => re.test(f)) && !excluded.has(f));

const oldUrls = new Map(); // url -> source
const add = (url, src) => oldUrls.has(url) || oldUrls.set(url, src);
const prefix = (lang, url) => (lang === defaultLang ? url : `/${lang}${url}`);

for (const file of sourceFiles) {
  const isMd = file.endsWith('.md');
  const isHtml = file.endsWith('.html');
  const text = isMd || isHtml ? show(file) : '';
  if (!(isMd || (isHtml && text.startsWith('---\n')))) {
    add('/' + file, file); // static file, copied as-is (default language only)
    continue;
  }
  const { data } = matter(text);
  const permalink =
    data.permalink ?? '/' + file.replace(/\.(md|html)$/, '.html').replace(/(^|\/)index\.html$/, '$1');
  // A page without `lang` is rendered by Polyglot in every language.
  const langs = data.lang ? [data.lang] : oldLangs;
  for (const lang of langs) add(prefix(lang, permalink), file);
}
if (plugins.includes('jekyll-sitemap')) {
  add('/sitemap.xml', 'jekyll-sitemap');
  if (!sourceFiles.includes('robots.txt')) add('/robots.txt', 'jekyll-sitemap');
}

const outFileFor = (url) => path.join(OUT, ...decodeURIComponent(url).split('/').filter(Boolean), ...(url.endsWith('/') ? ['index.html'] : []));

const oldMissing = [];
const oldDropped = [];
for (const [url, src] of oldUrls) {
  if (fs.existsSync(outFileFor(url))) continue;
  (DROPPED.has(url) ? oldDropped : oldMissing).push(`${url}  (from ${src})`);
}

// ---------- 2 + 3. Internal links and anchors in out/**/*.html ----------
const htmlFiles = walk(OUT).filter((f) => f.endsWith('.html'));
const idCache = new Map();
const idsOf = (file) => {
  if (!idCache.has(file)) {
    const html = fs.readFileSync(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};
const decodeAttr = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

let linkCount = 0;
let anchorCount = 0;
const brokenLinks = new Set();
const brokenAnchors = new Set();
for (const file of htmlFiles) {
  const rel = path.relative(OUT, file).split(path.sep).join('/');
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/\shref="([^"]*)"/g)) {
    let href = decodeAttr(m[1]);
    if (href.startsWith(SITE_URL + '/')) href = href.slice(SITE_URL.length);
    if (href.startsWith('#')) {
      anchorCount++;
      const id = decodeURIComponent(href.slice(1));
      if (id && !idsOf(file).has(id)) brokenAnchors.add(`${rel}: ${href}`);
      continue;
    }
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_next/')) continue;
    linkCount++;
    const [pathPart, hash] = href.split('#');
    const target = outFileFor(pathPart.split('?')[0]);
    if (!fs.existsSync(target)) {
      brokenLinks.add(`${rel}: ${href}`);
    } else if (hash) {
      anchorCount++;
      if (!idsOf(target).has(decodeURIComponent(hash))) brokenAnchors.add(`${rel}: ${href}`);
    }
  }
}

// ---------- Summary ----------
const list = (title, items) => {
  items = [...items];
  if (items.length) console.log(`${title}:\n  ${items.join('\n  ')}`);
};
console.log(`Old site (git ${REF}, ${oldLangs.length} languages): ${oldUrls.size} URLs, ${oldUrls.size - oldMissing.length - oldDropped.length} present, ${oldMissing.length} missing, ${oldDropped.length} intentionally dropped.`);
console.log(`Internal links: ${linkCount} checked in ${htmlFiles.length} HTML files, ${brokenLinks.size} broken.`);
console.log(`Anchors: ${anchorCount} checked, ${brokenAnchors.size} broken.`);
list('Intentionally dropped (old Jekyll theme files)', oldDropped);
list('MISSING old URLs', oldMissing);
list('BROKEN links', brokenLinks);
list('BROKEN anchors', brokenAnchors);

const failed = oldMissing.length + brokenLinks.size + brokenAnchors.size;
console.log(failed ? `FAILED: ${failed} problem(s).` : 'All checks passed.');
if (failed) process.exitCode = 1;
