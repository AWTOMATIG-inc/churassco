# API Reference - Churrasco Restaurant Website

## 🌐 Custom Backend APIs
> [!NOTE]
> **Not Found / Not Applicable**
> This application is a client-centric static marketing and reservation interface. It does not integrate server databases, custom REST endpoints, or server-side API routes within this codebase.

---

## 📊 Client-Side Integration Operations

Instead of executing server POST requests, forms simulate transmission delays locally and dispatch logging parameters to Google Tag Manager (GTM) for conversion tracking.

### 1. DataLayer Push Adapter
Located at `src/lib/gtm.js`, this module provides a safe proxy wrapper to push events into the browser context.

#### Definition
```javascript
/**
 * Pushes custom interaction events to the GTM browser dataLayer.
 * Prevents execution errors during Node.js server prerendering.
 * 
 * @param {Object} event - Structured event parameters and payloads.
 */
export function pushToDataLayer(event) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(event);
}
```

---

## 🗺️ External Services Integration

### Google Maps Embedded Iframe
Used in `src/components/contact/InteractiveMap.jsx` and `src/app/book-table/page.js` to render maps:
- **Provider**: Google Maps Embed API
- **Grayscale Overlays**: Custom styling rules are applied to the maps containers to darken and invert coordinates matching the brand's aesthetic:
  ```css
  iframe {
    filter: grayscale(1) invert(1) contrast(1.25) brightness(0.75);
    transition: all 0.7s ease;
  }
  iframe:hover {
    filter: none;
  }
  ```
- **Configuration Values**:
  - *Base Coordinates (Khilgaon)*: `Churrasco Taltola, Dhaka` (embedded via specific query parameters).
  - *Gulshan Signature Atelier*: `Gulshan 2, Dhaka`.
