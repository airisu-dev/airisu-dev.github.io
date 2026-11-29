import type { Lang } from "@/lib/languages";
import { strings } from "@/lib/strings";
import { AppleIcon } from "@/components/icons";

const tones = {
  /** Primary button on light surfaces (home cards). */
  ink: "bg-night text-white hover:bg-night-raised hover:text-white",
  /** Primary button on the dark hero band. */
  amber: "bg-amber text-ink hover:bg-[#f5b85a] hover:text-ink",
};

/** "Download on the App Store" link, in the visitor's language. */
export function AppStoreButton({ href, lang, tone }: { href: string; lang: Lang; tone: keyof typeof tones }) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-11 max-w-full items-center gap-2 rounded-xl px-[18px] py-2 text-[15px] font-semibold no-underline ${tones[tone]}`}
    >
      <AppleIcon />
      <span className="wrap-break-word">{strings[lang].download}</span>
    </a>
  );
}
