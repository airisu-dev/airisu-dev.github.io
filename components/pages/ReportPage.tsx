import type { Metadata } from "next";
import type { Lang } from "@/lib/languages";
import { appTitle, pageMetadata, reportEmbedUrl, reportFormUrl, type AppId } from "@/lib/site";
import { strings } from "@/lib/strings";
import { PageHero } from "@/components/PageHero";
import { COLUMN } from "@/components/Prose";
import { PageFrame } from "@/components/SiteShell";

const FRAME_ID = "report-form";
const EMBED_JS = "https://tally.so/widgets/embed.js";

/**
 * Runs right after the <iframe> is parsed: merges this page's query string into the embed
 * URL (so /micmate/report/?version=1.2 reaches the form as a hidden field; the embed's own
 * params win) and starts loading the form at once by setting src itself. Tally's own
 * loadEmbeds() only sets src for [data-tally-src] iframes once an IntersectionObserver
 * reports them visible, which delays the form by seconds. So data-tally-src is removed and
 * embed.js is loaded only for its resizing (dynamicHeight), which loadEmbeds() sets up for
 * iframes that already have a src. If embed.js is blocked, the form still shows at 600px.
 */
const embedScript = `(function(){var d=document,f=d.getElementById(${JSON.stringify(FRAME_ID)});if(!f)return;var u=new URL(f.dataset.tallySrc);new URLSearchParams(location.search).forEach(function(v,k){if(!u.searchParams.has(k))u.searchParams.set(k,v)});f.removeAttribute("data-tally-src");f.src=u.href;var go=function(){if(typeof Tally!=="undefined")Tally.loadEmbeds()};if(typeof Tally!=="undefined")return go();var s=d.createElement("script");s.src=${JSON.stringify(EMBED_JS)};s.async=true;s.onload=go;d.head.appendChild(s)})();`;

export function reportMetadata(app: AppId, lang: Lang): Metadata {
  return pageMetadata({ lang, path: `/${app}/report/`, title: appTitle(app, strings[lang].report, lang), noindex: true });
}

/** /<app>/report/ : the app's Tally problem-report form, embedded. */
export function ReportPage({ app, lang }: { app: AppId; lang: Lang }) {
  const t = strings[lang];
  const embedUrl = reportEmbedUrl(app);
  return (
    <PageFrame lang={lang} appNav={{ app, current: "report" }}>
      <PageHero app={app} lang={lang} title={appTitle(app, t.report, lang)} appStore={false} />
      <div className={`${COLUMN} pt-10 pb-24 sm:pt-14 sm:pb-[120px]`}>
        {/* The inline script changes data-tally-src and Tally sets src/height before hydration.
            Not loading="lazy": Tally's loadEmbeds() defers lazy iframes until they scroll into
            view, and the form is this page's main content, so load it right away. */}
        <iframe
          id={FRAME_ID}
          data-tally-src={embedUrl}
          width="100%"
          height={600}
          frameBorder={0}
          title={t.report}
          className="block w-full border-0 bg-transparent"
          suppressHydrationWarning
        />
        <script dangerouslySetInnerHTML={{ __html: embedScript }} />
        <noscript>
          <style>{`#${FRAME_ID}{display:none}`}</style>
          <iframe src={embedUrl.replace("&dynamicHeight=1", "")} width="100%" height={900} frameBorder={0} title={t.report} className="block w-full border-0" />
        </noscript>
        <p className="mt-6 mb-0 text-sm text-subtle">
          <a href={reportFormUrl(app)} className="text-subtle underline underline-offset-2 hover:text-ink">
            {t.openForm}
          </a>
        </p>
      </div>
    </PageFrame>
  );
}
