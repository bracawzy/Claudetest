/**
 * Loads GoatCounter on every page and exposes trackEvent() for things that
 * aren't page views, like someone using a calculator.
 *
 * Included on every page with:
 *   <script type="module" src=".../js/analytics.js"></script>
 */
import { GOATCOUNTER_CODE, shouldTrack, endpointFor } from "./lib/analytics-config.js";

const enabled = shouldTrack(location.hostname);

if (enabled) {
  const script = document.createElement("script");
  script.async = true;
  // Our own copy of GoatCounter's script (see js/vendor/count.js), so no
  // code from another server runs on this site. Only the visit record is
  // sent to GoatCounter.
  script.src = new URL("./vendor/count.js", import.meta.url).href;
  script.dataset.goatcounter = endpointFor(GOATCOUNTER_CODE);
  document.head.appendChild(script);
}

/**
 * Count a named event, e.g. trackEvent("price-calculator/discount").
 * Does nothing when analytics are off or the counter hasn't loaded.
 */
export function trackEvent(name, title = name) {
  if (!enabled) return;
  window.goatcounter?.count?.({ path: name, title, event: true });
}
