// The 15 site languages, in the same order as the Jekyll/Polyglot config.
export const languages = [
  "en", "vi", "es", "pt-BR", "ja", "de", "fr", "zh-Hans", "zh-Hant",
  "ko", "id", "ru", "tr", "it", "th",
] as const;

export type Lang = (typeof languages)[number];
export const defaultLang: Lang = "en";
/** Languages served under a /<lang>/ prefix (everything except English). */
export const prefixedLanguages = languages.filter((l) => l !== defaultLang);

export const languageNames: Record<Lang, string> = {
  en: "English",
  vi: "Tiếng Việt",
  es: "Español",
  "pt-BR": "Português (Brasil)",
  ja: "日本語",
  de: "Deutsch",
  fr: "Français",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  ko: "한국어",
  id: "Bahasa Indonesia",
  ru: "Русский",
  tr: "Türkçe",
  it: "Italiano",
  th: "ไทย",
};

export const languageCaptions: Record<Lang, string> = {
  en: "Continue in English",
  vi: "Tiếp tục bằng tiếng Việt",
  es: "Continuar en español",
  "pt-BR": "Continuar em português",
  ja: "日本語で続ける",
  de: "Auf Deutsch fortfahren",
  fr: "Continuer en français",
  "zh-Hans": "继续使用简体中文",
  "zh-Hant": "繼續使用繁體中文",
  ko: "한국어로 계속하기",
  id: "Lanjutkan dalam Bahasa Indonesia",
  ru: "Продолжить на русском",
  tr: "Türkçe devam et",
  it: "Continua in italiano",
  th: "ดำเนินการต่อเป็นภาษาไทย",
};

export function isLang(value: string): value is Lang {
  return (languages as readonly string[]).includes(value);
}

/** Prefix a site path ("/micmate/") with the language segment, if any. */
export function localizePath(path: string, lang: Lang): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}
