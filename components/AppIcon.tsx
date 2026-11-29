import type { AppId } from "@/lib/site";

function SunSlash({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#F2A93B" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      <path d="M4 20L20 4" stroke="#FFFFFF" />
    </svg>
  );
}

function Mic({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#16181D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <path d="M12 18v3" />
    </svg>
  );
}

/**
 * App icon tile. "card" = 72px tile on the home cards; "hero" = 88px tile on
 * the dark support/privacy band.
 */
export function AppIcon({ app, variant = "card" }: { app: AppId; variant?: "card" | "hero" }) {
  const hero = variant === "hero";
  const tile = hero ? "size-[88px] rounded-[22px]" : "size-[72px] rounded-[18px]";
  const bg =
    app === "micmate"
      ? "bg-amber"
      : hero
        ? "bg-night-raised border border-[#343842]"
        : "bg-night";
  const glyph = app === "micmate" ? <Mic size={hero ? 46 : 38} /> : <SunSlash size={hero ? 48 : 40} />;
  return (
    <div aria-hidden="true" className={`${tile} ${bg} flex flex-none items-center justify-center`}>
      {glyph}
    </div>
  );
}
