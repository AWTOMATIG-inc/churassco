/**
 * Pushes custom analytical tracking event data to Google Tag Manager (GTM).
 * Includes runtime checks to prevent node execution errors during SSR.
 * 
 * @param {Object} event - Analytics data payload structure (must include a string 'event' property).
 */
export function pushToDataLayer(event) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}
