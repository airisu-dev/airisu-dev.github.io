// Convert the Jekyll (Polyglot) Markdown sources into MDX under content/.
// Rerunnable and idempotent: every output file is fully regenerated from its source.
// Sources are read from git history (the last commit with _config.yml), not the working tree.
// Usage: bun scripts/convert-content.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { git, jekyllRef } from './site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['en', 'vi', 'es', 'pt-BR', 'ja', 'de', 'fr', 'zh-Hans', 'zh-Hant', 'ko', 'id', 'ru', 'tr', 'it', 'th'];
const REPORT_ID = 'how-to-report-a-problem';

const warnings = [];
const notes = [];

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8').replace(/\r\n?/g, '\n');

// The Jekyll sources were deleted from the working tree after the migration; read them from
// the last commit that had them (jekyllRef in scripts/site.mjs; OLD_SITE_REF overrides).
let sourceRef;
function readSource(rel) {
  try {
    sourceRef ??= jekyllRef();
    return git('show', `${sourceRef}:${rel}`).replace(/\r\n?/g, '\n');
  } catch (err) {
    console.error(`convert-content: cannot read Jekyll source "${rel}" from git${sourceRef ? ` (${sourceRef})` : ''}: ${err.message.trim()}`);
    process.exit(1);
  }
}

function write(rel, text) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, text, 'utf8');
}

// YAML double-quoted scalars accept JSON string syntax.
const yamlStr = (s) => JSON.stringify(s);

function frontMatter(obj) {
  const lines = Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${yamlStr(String(v))}`);
  return `---\n${lines.join('\n')}\n---\n`;
}

function decodeEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

// Escape prose so MDX does not read it as JSX or expressions.
const escapeText = (s) => s.replace(/</g, '&lt;').replace(/\{/g, '\\{').replace(/\}/g, '\\}');

// JSX attribute: plain quotes unless the value has a double quote.
const attr = (name, value) => (value.includes('"') ? `${name}={${JSON.stringify(value)}}` : `${name}="${value}"`);

// GitHub/kramdown-style slug, for matching heading text to existing #anchors.
const slug = (s) =>
  s
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');

function stripLiquidAndComments(body, rel) {
  let out = body.replace(/<!--[\s\S]*?-->/g, () => {
    notes.push(`${rel}: removed HTML comment`);
    return '';
  });
  if (/\{%|\{\{/.test(out)) warnings.push(`${rel}: Liquid remained in body`);
  return out;
}

// ---------- Markdown pages (support / privacy) ----------
function convertMarkdownBody(body, rel, { isSupport }) {
  body = stripLiquidAndComments(body, rel);
  const lines = body.split('\n');

  // Pass 1: collect headings (explicit ids and slugs).
  const headingRe = /^(#{1,6})\s+(.*?)\s*(?:\{#([^}\s]+)\})?\s*$/;
  const headings = [];
  let inFence = false;
  lines.forEach((line, i) => {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) return;
    const m = line.match(headingRe);
    if (m) headings.push({ i, level: m[1].length, text: m[2], id: m[3] || null });
  });

  // Anchors used in links.
  const anchors = new Set([...body.matchAll(/\]\(#([^)\s]+)\)/g)].map((m) => decodeURIComponent(m[1])));
  const anchorRewrites = new Map();

  if (isSupport && !headings.some((h) => h.id === REPORT_ID)) {
    // Find the heading that is the "report a problem" section: slug matches the
    // canonical id or one of the in-page anchors that has no explicit id.
    const explicit = new Set(headings.filter((h) => h.id).map((h) => h.id));
    const candidates = new Set([REPORT_ID, ...[...anchors].filter((a) => !explicit.has(a))]);
    const target = headings.find((h) => !h.id && candidates.has(slug(h.text)));
    if (target) {
      const oldSlug = slug(target.text);
      target.id = REPORT_ID;
      notes.push(`${rel}: gave "${target.text}" id="${REPORT_ID}" (was implicit #${oldSlug})`);
      if (oldSlug !== REPORT_ID) anchorRewrites.set(oldSlug, REPORT_ID);
    } else {
      warnings.push(`${rel}: no heading found for #${REPORT_ID}`);
    }
  }

  // Pass 2: emit.
  const out = [];
  inFence = false;
  const byLine = new Map(headings.map((h) => [h.i, h]));
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }

    const h = byLine.get(i);
    if (h) {
      const text = escapeText(h.text);
      if (h.id) {
        out.push('', `<h${h.level} id="${h.id}">${text}</h${h.level}>`, '');
      } else {
        out.push(`${'#'.repeat(h.level)} ${text}`);
      }
      continue;
    }

    if (/^\s*>/.test(line)) warnings.push(`${rel}:${i + 1}: line starts with ">" (blockquote): ${line}`);

    // FAQ question: whole line is one bold run, next line is the answer text.
    const faq = line.match(/^\*\*([^*]+)\*\*\s*$/);
    const next = lines[i + 1];
    if (faq && next !== undefined && next.trim() !== '' && !/^\s*([-*+]|\d+\.|#)\s/.test(next)) {
      out.push(`### ${escapeText(faq[1].trim())}`, '');
      continue;
    }

    line = escapeText(line);
    for (const [from, to] of anchorRewrites) {
      line = line.split(`](#${from})`).join(`](#${to})`);
      line = line.split(`](#${encodeURIComponent(from)})`).join(`](#${to})`);
    }
    out.push(line);
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function convertPage(srcRel, destRel, opts) {
  const { data, content } = matter(readSource(srcRel));
  const fm = { title: data.title, description: data['share-description'] };
  write(destRel, frontMatter(fm) + '\n' + convertMarkdownBody(content, srcRel, opts));
}

// ---------- Home ----------
function convertHome(srcRel, destRel) {
  const { content } = matter(readSource(srcRel));
  const body = stripLiquidAndComments(content, srcRel);
  const intro = body.match(/<p class="intro">([\s\S]*?)<\/p>/);
  if (!intro) warnings.push(`${srcRel}: no intro paragraph`);

  const cards = [];
  const re =
    /<h2 class="project-name">([\s\S]*?)<\/h2>\s*<p class="project-description">([\s\S]*?)<\/p>\s*<a class="project-link" href="([^"]+)">([\s\S]*?)<\/a>/g;
  for (const m of body.matchAll(re)) {
    const [, name, desc, href, cta] = m.map((s) => decodeEntities(s.trim()));
    const app = href.includes('micmate') ? 'micmate' : 'no-more-hdr';
    cards.push(
      `<AppCard ${attr('app', app)} ${attr('name', name)} ${attr('href', href)} ${attr('cta', cta)}>\n\n${escapeText(desc)}\n\n</AppCard>`,
    );
  }
  const expected = (body.match(/class="project-name"/g) || []).length;
  if (cards.length !== expected) warnings.push(`${srcRel}: parsed ${cards.length} cards, expected ${expected}`);

  const fm = frontMatter({ intro: intro ? decodeEntities(intro[1].trim()) : undefined });
  write(destRel, fm + '\n' + cards.join('\n\n') + '\n');
}

// ---------- Language picker ----------
function convertLanguage(srcRel, destRel) {
  const { data } = matter(readSource(srcRel));
  write(destRel, frontMatter({ title: data.title }));
}

// ---------- Run ----------
let count = 0;
for (const lang of LANGS) {
  convertHome(lang === 'en' ? 'index.md' : `index.${lang}.md`, `content/home/${lang}.mdx`);
  convertLanguage(`language/index.${lang}.md`, `content/language/${lang}.mdx`);
  for (const app of ['no-more-hdr', 'micmate']) {
    convertPage(`${app}/index.${lang}.md`, `content/${app}/support/${lang}.mdx`, { isSupport: true });
    convertPage(`${app}/privacy.${lang}.md`, `content/${app}/privacy/${lang}.mdx`, { isSupport: false });
  }
  count += 6;
}

// ---------- Post checks on the written files ----------
const outDirs = ['home', 'language', 'no-more-hdr/support', 'no-more-hdr/privacy', 'micmate/support', 'micmate/privacy'];
for (const dir of outDirs) {
  for (const lang of LANGS) {
    const rel = `content/${dir}/${lang}.mdx`;
    const text = read(rel);
    const { content } = matter(text);
    const ids = new Set([...content.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
    for (const m of content.matchAll(/\]\(#([^)\s]+)\)/g)) {
      if (!ids.has(m[1])) warnings.push(`${rel}: link #${m[1]} has no matching id`);
    }
    if (dir.endsWith('support')) {
      const n = (content.match(/id="how-to-report-a-problem"/g) || []).length;
      if (n !== 1) warnings.push(`${rel}: ${n} x id="${REPORT_ID}" (expected 1)`);
    }
    if (/\{%|\{\{|%\}|\}\}/.test(content)) warnings.push(`${rel}: Liquid survived`);
    if (/<!--/.test(content)) warnings.push(`${rel}: HTML comment survived`);
    if (/\{#/.test(content)) warnings.push(`${rel}: kramdown id survived`);
  }
}

console.log(`Wrote ${count} files.`);
if (notes.length) console.log('Notes:\n  ' + notes.join('\n  '));
if (warnings.length) {
  console.log('Warnings:\n  ' + warnings.join('\n  '));
  process.exitCode = 1;
} else {
  console.log('Checks passed: links/ids, report heading, no Liquid, no comments, no blockquote lines.');
}
