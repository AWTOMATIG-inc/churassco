# Routing Guide - Churrasco Restaurant Website

A comprehensive map of the Next.js App Router route structure, sitemaps, nested layouts, and metadata exports.

---

## 🗺️ Route Tree Map
The website uses static subfolders inside the `src/app/` directory to define sitemap URLs:

```text
/ (Home) ─────────────────────────> src/app/page.js
├── /about-us ────────────────────> src/app/about-us/page.js
├── /book-table ──────────────────> src/app/book-table/page.js
├── /chefs-special ───────────────> src/app/chefs-special/page.js
├── /contact ─────────────────────> src/app/contact/page.js
└── /menu/ (Subfolder Category Page)
    ├── /menu/beverages ──────────> src/app/menu/beverages/page.jsx
    ├── /menu/bread-and-dessert ──> src/app/menu/bread-and-dessert/page.jsx
    ├── /menu/fish-and-platters ──> src/app/menu/fish-and-platters/page.jsx
    ├── /menu/noodles-and-pasta ──> src/app/menu/noodles-and-pasta/page.jsx
    └── /menu/salad-and-kebab ────> src/app/menu/salad-and-kebab/page.jsx
```

---

## 🏗️ Layout Nesting Hierarchy
1. **Global Layout (`src/app/layout.js`)**:
   - Wraps every page.
   - Sets up localized font variables (`bernier`, `helvetica`, `monthoers`, `island`).
   - Injects the GTM script module (`<GoogleTagManager />`).
   - Renders the global `<Header />` navigation and `<Footer />` layout wrapped in the `<HeaderContextProvider>`.
2. **Page Specific Sections**:
   - Renders page-specific content grids.
   - Menu routes inject category paginations enabling slide/tab transitions between beverages, pasta, and fish.

---

## 🔗 Metadata Construction
SEO configuration is managed by exporting static metadata from each page:
```javascript
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "Contact Us | Churrasco Restaurant",
  description: "Get in touch with Churrasco, Dhaka's authentic Brazilian steakhouse.",
  path: "/contact",
});
```

---

## 🤖 Crawlers & Sitemaps Configurations

- **Dynamic Sitemap Generation (`src/app/sitemap.js`)**:
  Prerenders XML sitemaps returning routes, last modified timestamps, priority ranks, and crawling frequencies dynamically.
- **Search Exclusions (`src/app/robots.js`)**:
  Blocks search engines from scraping indexation endpoints (`/admin`, `/dashboard`, `/api`, `/auth`) while allowing access to public routes.
