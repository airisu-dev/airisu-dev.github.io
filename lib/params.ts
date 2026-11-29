import { notFound } from "next/navigation";
import { isLang, type Lang } from "@/lib/languages";
import { isApp, type AppId } from "@/lib/site";

export type LangParams = Promise<{ lang: string }>;
export type AppParams = Promise<{ lang: string; app: string }>;

export function toLang(value: string): Lang {
  if (!isLang(value) || value === "en") notFound();
  return value;
}

export function toApp(value: string): AppId {
  if (!isApp(value)) notFound();
  return value;
}
