import type { AppId } from "@/lib/site";

/**
 * App icon (256px WebP artwork, rounded like an iOS icon). "card" = 72px on the
 * home cards; "hero" = 88px on the dark support/privacy band. Decorative: the
 * app name always sits next to it.
 */
export function AppIcon({ app, variant = "card" }: { app: AppId; variant?: "card" | "hero" }) {
  const hero = variant === "hero";
  const size = hero ? 88 : 72;
  return (
    <img
      src={`/icons/${app}.webp`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      decoding="async"
      className={`flex-none rounded-[22%] ring-1 ${hero ? "size-[88px] ring-white/10" : "size-[72px] ring-black/5"}`}
    />
  );
}
