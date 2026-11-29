// Shared constants for the build scripts (plain JS, so Node can run them without a TS loader).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT = path.join(ROOT, 'out');
export const SITE_URL = 'https://airisu-dev.github.io';
export const DEFAULT_LANG = 'en';

// The single source of truth is lib/*.ts; read the string-array literals from there.
function readTsArray(file, name) {
  const src = fs.readFileSync(path.join(ROOT, 'lib', file), 'utf8');
  const m = src.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\]`));
  if (!m) throw new Error(`scripts/site.mjs: could not find "export const ${name} = [...]" in lib/${file}`);
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

export const LANGS = readTsArray('languages.ts', 'languages');
if (!LANGS.includes(DEFAULT_LANG)) throw new Error(`scripts/site.mjs: "${DEFAULT_LANG}" missing from lib/languages.ts`);
export const APPS = readTsArray('site.ts', 'apps');

/** "/micmate/" -> "/ja/micmate/" (en stays at the root). */
export const localizePath = (p, lang) => (lang === DEFAULT_LANG ? p : `/${lang}${p}`);

/** Recursively list files under dir (absolute paths). */
export function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

/** out/ file path -> site URL path ("out/ja/micmate/index.html" -> "/ja/micmate/"). */
export function urlPathOf(file) {
  const rel = path.relative(OUT, file).split(path.sep).join('/');
  return '/' + rel.replace(/(^|\/)index\.html$/, '$1');
}

// ---------- Git access to the old Jekyll sources ----------
export const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
const gitOk = (...args) => {
  try {
    git(...args);
    return true;
  } catch {
    return false;
  }
};

/**
 * Short hash of the last commit that still has the Jekyll site (_config.yml).
 * Starts from $OLD_SITE_REF, else main (else HEAD), and steps back past the commit that
 * deleted Jekyll if needed. Needs full history (CI: actions/checkout fetch-depth: 0).
 */
export function jekyllRef() {
  let ref = process.env.OLD_SITE_REF || (gitOk('rev-parse', '--verify', '--quiet', 'main') ? 'main' : 'HEAD');
  if (!gitOk('cat-file', '-e', `${ref}:_config.yml`)) {
    const last = git('rev-list', '-1', ref, '--', '_config.yml').trim();
    if (!last) throw new Error(`no _config.yml anywhere in the history of ${ref} (shallow clone? use fetch-depth: 0)`);
    ref = `${last}^`;
  }
  return git('rev-parse', '--short', ref).trim();
}
