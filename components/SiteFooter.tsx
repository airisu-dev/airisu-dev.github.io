import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1080px] flex-wrap justify-between gap-4 px-4 py-8 text-sm text-subtle sm:px-6">
        <span>© {new Date().getFullYear()} {SITE_NAME}</span>
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-muted hover:text-amber-ink">
          {CONTACT_EMAIL}
        </a>
      </div>
    </footer>
  );
}
