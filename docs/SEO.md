# Technical SEO Guide - Churrasco Restaurant Website

A comprehensive guide to metadata exports, JSON-LD structured schema injections, canonical paths, sitemaps, robots, and SEO optimization.

---

## 🛠️ Metadata Constructor (`src/lib/metadata.js`)
To maintain consistency across social crawls and search result listings, all metadata is constructed using the `constructMetadata` helper.

### Key Outputs
- **Canonical Alternate Links**: Automatically generated using absolute paths.
- **OpenGraph & Twitter Cards**: Configured with standard assets (`/images/churrasco-og.png`) and default card styles.
- **Crawler Indexation Directives**: Disallows indexing of pages when `noIndex: true` is passed, otherwise defaults to standard indexation.

---

## 🕸️ JSON-LD Structured Schema Injections
Search engines parse local business structures from injected structured scripts:

| Page Route | Schema Types | Schema Role |
| :--- | :--- | :--- |
| `/` (Home) | `Organization`, `WebSite`, `Restaurant` | Declares business details, coordinates, hours, and branding. |
| `/about-us` | `AboutPage`, `Restaurant` | Declares historical content records and operational details. |
| `/book-table` | `Restaurant` | Identifies booking acceptances and location telephone details. |
| `/contact` | `ContactPage`, `Restaurant` | Links contact details to local search queries. |
| `/menu/*` | `Menu` | Displays menus list items to crawler bots. |

### BreadcrumbList Schema
The `<Breadcrumbs />` component dynamically extracts path segments and injects a `BreadcrumbList` schema listing page indices in the search results hierarchy.

---

## 🧭 Search Engine Optimization Guidelines for Developers

When creating a new route inside the `src/app/` folder, follow these steps to preserve high SEO visibility:

### 1. Export Metadata
Import `constructMetadata` and define properties:
```javascript
import { constructMetadata } from "@/lib/metadata";

export const metadata = constructMetadata({
  title: "New Page Title | Churrasco Restaurant",
  description: "Description optimized for click-through rates.",
  path: "/new-page",
});
```

### 2. Inject Structured Schema Data
Add a valid JSON-LD structure inside the render body using standard React scripts:
```jsx
export default function NewPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "New Page",
    "description": "..."
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* page content */}
    </main>
  );
}
```
