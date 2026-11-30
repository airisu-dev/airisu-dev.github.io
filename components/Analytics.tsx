import Script from "next/script";
import { ANALYTICS } from "@/lib/site";

const AMPLITUDE_SDK = "https://cdn.amplitude.com/libs/analytics-browser-2.49.0-min.js.gz";

/**
 * Page-view analytics: Firebase Analytics (GA4 gtag.js with the Firebase web
 * app's measurement ID) and Amplitude (page views + sessions only, no other
 * autocapture, no session replay). Every link is a full page load, so each load
 * sends one page view. Renders nothing when the IDs aren't set (dev, local builds).
 * afterInteractive: runs after the <head> language redirect, so a redirected
 * first visit is counted once, on the page the visitor lands on.
 */
export function Analytics() {
  const { gaId, amplitudeKey } = ANALYTICS;
  if (!gaId && !amplitudeKey) return null;
  const load = (src: string, onload = "") =>
    `(function(){var s=document.createElement('script');s.async=true;s.src=${JSON.stringify(src)};${onload}document.head.appendChild(s);})();`;
  let js = "";
  if (gaId) {
    js +=
      `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}` +
      `gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});` +
      load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }
  if (amplitudeKey) {
    const options = {
      // No remote config fetch (it only serves settings for features we don't use).
      fetchRemoteConfig: false,
      autocapture: {
        pageViews: true,
        sessions: true,
        attribution: false,
        formInteractions: false,
        fileDownloads: false,
        elementInteractions: false,
        frustrationInteractions: false,
        pageUrlEnrichment: false,
        networkTracking: false,
        webVitals: false,
      },
    };
    js += load(
      AMPLITUDE_SDK,
      `s.onload=function(){window.amplitude.init(${JSON.stringify(amplitudeKey)},${JSON.stringify(options)});};`,
    );
  }
  return (
    <Script id="analytics" strategy="afterInteractive">
      {js}
    </Script>
  );
}
