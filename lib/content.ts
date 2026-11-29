import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { MDXContent } from "mdx/types";
import type { Lang } from "@/lib/languages";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Entry<T> = { data: T; body: string };

/** Read content/<section>/<lang>.mdx and split its YAML front matter from the body. */
export const readEntry = cache(function readEntry<T = Record<string, unknown>>(
  section: string,
  lang: Lang,
): Entry<T> {
  const file = path.join(CONTENT_DIR, section, `${lang}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { data: data as T, body: content };
});

/** Compile and run an MDX body at build time; returns the MDX component. */
export const compileMdx = cache(async function compileMdx(body: string): Promise<MDXContent> {
  const mod = await evaluate(body, {
    ...(runtime as Parameters<typeof evaluate>[1]),
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return mod.default;
});
