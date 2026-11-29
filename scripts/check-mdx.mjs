// Compile every content/**/*.mdx body with @mdx-js/mdx (+ remark-gfm).
// Usage: bun scripts/check-mdx.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : e.name.endsWith('.mdx') ? [p] : [];
  });
}

const files = walk(CONTENT).sort();
let failed = 0;
for (const file of files) {
  const { content } = matter(fs.readFileSync(file, 'utf8'));
  try {
    await compile(content, { remarkPlugins: [remarkGfm] });
  } catch (err) {
    failed++;
    console.log(`FAIL ${path.relative(ROOT, file)}: ${err.message}`);
  }
}
console.log(`${files.length - failed}/${files.length} compiled, ${failed} failed.`);
if (failed) process.exitCode = 1;
