# Project Structure & Architecture Blueprint

A comprehensive technical guide for developers onboarding, maintaining, or extending the Churrasco Restaurant Web Application.

---

## 🏛️ Project Architecture

The application is structured on **Next.js 16 (App Router)** and utilizes a modular, component-based layout design:

* **Static Site Generation (SSG)**: All public page routes compile during build time into optimized static HTML files. Client-side navigation pre-fetches these pages, providing instant transitions.
* **Component-Level Boundaries (RSC vs. Client Components)**:
  * **Server Components (RSC)**: Used by default for all page structures, layouts, SEO metadata, and JSON-LD schema configurations to minimize client-side javascript and improve SEO.
  * **Client Components (`"use client"`)**: Isolated strictly to interactive blocks, such as form inputs, calendar widgets, Swiper sliders, map toggles, and audio player contexts.
* **Global Contexts**: Light React Context Providers (e.g. `HeaderContextProvider`) are used to share UI state globally without overhead from heavy libraries.

---

## 📁 Folder Structure

Below is the directory map of the codebase:

```text
churassco/
├── public/                      # Raw static assets served directly
│   ├── audio/                 # Background music files
│   ├── fonts/                 # Compressed local web fonts
│   └── images/                # Static OG and brand images
└── src/
    ├── app/                   # Next.js App Router routes, layouts, and global styles
    ├── assets/                # Local brand graphics imported directly via Next.js Image
    ├── components/            # Reusable React components grouped by feature area
    │   ├── about/             # Subcomponents for the /about-us page
    │   ├── bookTable/         # Step-by-step reservation forms
    │   ├── chefs-special/     # Slider and menu panels for chefs-special
    │   ├── contact/           # Branch selectors, Google Maps, and inquiry forms
    │   └── home/              # Audio player, review sliders, and visual sections
    ├── constants/             # Centralized pure static JS arrays and configs
    ├── context/               # Global React contexts (Header Context)
    ├── hooks/                 # Reusable custom React hooks
    └── lib/                   # Shared utility modules (metadata constructor, GTM logger)
```

### Directory Guidelines

* **`src/app/`**: Contains page folders using kebab-case (e.g., `chefs-special`). Files must follow Next.js router names: `page.js`, `layout.js`, `not-found.js`, `robots.js`, `sitemap.js`. Ensure page files remain Server Components.
* **`src/components/`**: PascalCase files representing visual sections or UI blocks. Organize page-specific components in nested subfolders named after the route they serve (e.g., `components/contact/`). Avoid putting static arrays or JSON files here.
* **`src/constants/`**: Holds pure Javascript configurations or static arrays (e.g., static lists of menu items, FAQs, navigation paths). Filenames should use snake_case or kebab-case. Do not import React hooks or contexts here.
* **`src/hooks/`**: Custom hooks (e.g., `useBookTableForm.js`). Files must start with `use`.
* **`src/lib/`**: Pure functions, configurations, and general-purpose helpers (e.g. SEO constructors, telemetry script wrappers).

---

## 🗺️ Routing Structure

The site defines public routes statically using folders in `src/app/`:

| Path | File Location | Purpose & Description |
| :--- | :--- | :--- |
| `/` | `src/app/page.js` | Home page detailing promotional highlights, reviews, values, and quick links. |
| `/about-us` | `src/app/about-us/page.js` | Brand page conveying history, credentials, values, and accolades. |
| `/book-table` | `src/app/book-table/page.js` | Direct table booking panel using a dynamic scheduler wizard. |
| `/chefs-special`| `src/app/chefs-special/page.js` | Visual display of signature recipes and chef specials. |
| `/contact` | `src/app/contact/page.js` | Location details, maps, hours, and general contact forms. |
| `/menu/...` | `src/app/menu/...` | Subfolder route category pages: |
| └── `/beverages` | `src/app/menu/beverages/page.jsx` | Hot and cold beverage options. |
| └── `/bread-and-dessert` | `src/app/menu/bread-and-dessert/page.jsx` | Dessert choices and baked selections. |
| └── `/fish-and-platters` | `src/app/menu/fish-and-platters/page.jsx` | Brazilian fish platters and grill signatures. |
| └── `/noodles-and-pasta` | `src/app/menu/noodles-and-pasta/page.jsx` | Specialty pasta and noodle options. |
| └── `/salad-and-kebab` | `src/app/menu/salad-and-kebab/page.jsx` | Salad selections and kebab configurations. |

---

## 🧩 Component Organization

Components are organized into three primary layers:
1. **Shared Layouts**: Root layouts (`src/app/layout.js`) wrapping the header and footer with global UI context.
2. **Reusable Primitives**: Primitives located in the root of `src/components/` (such as `ButtonWithBorder`, `DatePicker`, `Breadcrumbs`, and `Hero`) designed to accept customizable props.
3. **Feature-Specific Components**: Modules placed inside dedicated folders matching page directories (e.g., `components/contact/InteractiveMap.jsx`). New subcomponents should be added inside these respective feature folders to keep the root cleaner.

---

## 📊 Data & Content Management

Developers can update restaurant details, content, menus, and media coordinates in the following files:

* **Header Navigation Links**: [header_data.js](file:///d:/Work/churassco/src/constants/header_data.js)
* **Branch Locations, Hours, Map URLs, & FAQ Lists**: [contact_data.js](file:///d:/Work/churassco/src/constants/contact_data.js)
* **Chef's Special Recipes**: [chefs-special.js](file:///d:/Work/churassco/src/constants/chefs-special.js)
* **Menu Lists & Items**: Update the arrays directly inside their respective App Router route page files, for example, the `coldDrinks` array in [beverages/page.jsx](file:///d:/Work/churassco/src/app/menu/beverages/page.jsx).
* **Footer Brand Information & Flagship Coordinates**: Hardcoded directly inside [Footer.jsx](file:///d:/Work/churassco/src/components/Footer.jsx).
* **SEO Metadata & OpenGraph Assets**: Controlled by the metadata builder helper in [metadata.js](file:///d:/Work/churassco/src/lib/metadata.js) and configuration objects inside page routing directories.
* **Vector Graphic Icons**: Renders as react vectors inside [SvgIcons.jsx](file:///d:/Work/churassco/src/components/SvgIcons.jsx).
* **Static Images**: Standard JPG/PNG images are stored in `src/assets/` and imported locally, or placed in `/public/` for direct absolute path references.

---

## 🎨 Design System

Our design token assets are declared inside [globals.css](file:///d:/Work/churassco/src/app/globals.css) using Tailwind CSS v4 `@theme inline` parameters:

### Color Palette
* `brown` (`#801818`): Main background layer color.
* `orange` (`#e8822d`): Focus highlights, active tags, hover transitions, and accents.
* `dark-brown` (`#8a3324`): Background gradients and accents.
* `golden` (`#b9a155`): Text subheadings, calendar lines, and gold border boundaries.
* `dark-black` (`#100303`): Overlay structures, forms, dropdown cards, headers, and footers.
* `luxury-glass` (`rgba(26, 5, 5, 0.6)`): Glassmorphism container layer styling combined with `backdrop-blur-md` and `border-golden/25`.

### Typography
* **Primary Header (`--font-monthoers`)**: Upper-case editorial monthoers font used for high-impact page headings.
* **Secondary Title (`--font-bernier`)**: Distressed/shade font used for secondary headings and header navigation text.
* **Cursive Accent (`--font-island`)**: Island Moments script used for brief cursive accents.
* **Body & UI Forms (`--font-helvetica`)**: Helvetica Now Text. Used for readable paragraphs, forms, buttons, and descriptive cards.

### Spacing & Layout
* **Paddings**: Section vertical spacing is styled via `py-16` or `py-20` on mobile viewports, scaling to `py-24` or `py-32` on desktops.
* **Responsive Grid**: Maximum container bounds are limited to `1440px` with padding set to `px-6` (mobile) up to `md:px-12` (tablet/desktop) using a centered structural container wrapper class.

### Borders, Shadows & Motion Presets
* **Radii**: MD (`8px`), LG (`12px` - buttons/small cards), XL (`16px` - nav modals), 3XL (`24px` - booking panels), 4XL (`32px` - google map frames).
* **Shadows**: Luxury shadow preset (`--shadow-luxury`), Orange border outline glow (`--shadow-glow`), Accent drop shadow (`--shadow-premium`).
* **Motion transitions**: Page transitions are configured using Framer Motion (`duration: 0.8` or `1.2`). Card hovers smoothly scale to `1.02` while border color properties fade.

---

## 🕸️ SEO Structure

The application follows technical SEO rules to maintain indexing positions:

### Metadata Construction
Page titles, alternate links, canonical URLs, and index directions are generated by importing the `constructMetadata` utility from [metadata.js](file:///d:/Work/churassco/src/lib/metadata.js):
```javascript
export const metadata = constructMetadata({
  title: "Contact Us | Churrasco Restaurant",
  description: "Get in touch with Dhaka's premium Brazilian steakhouse.",
  path: "/contact",
});
```

### JSON-LD Structured Data
Structured JSON schemas are injected in the body markup of page templates:
* **Home (`/`)**: Injects `Organization`, `WebSite`, and `Restaurant` schemas mapping coordinates, hours, menus, and contact information.
* **About (`/about-us`)**: Injects `AboutPage` and `Restaurant` schemas.
* **Bookings (`/book-table`)**: Injects `Restaurant` schemas specifying table reservation configurations.
* **Menu routes (`/menu/...`)**: Injects `Menu` schemas defining item groups.
* **Breadcrumbs**: The `<Breadcrumbs />` component extracts routing lists and automatically exports a `BreadcrumbList` schema outlining result indexing hierarchies.

---

## ⚡ Performance Strategy

Optimizations implemented in the application to keep bundles lightweight:

1. **Lazy Loading Imports (`next/dynamic`)**: Below-the-fold pages and components (e.g., Swiper sliders, event cards, custom review panels, and the Background Audio Player) are loaded dynamically on the client browser.
2. **Font Subsetting**: Replaced the heavy local Island Moments TTF (610 KB) with native Next.js Google Fonts loader (delivering ~20 KB WOFF2). Remaining local fonts (Helvetica, Monthoers) were compressed into the `.woff2` format to save ~620 KB of raw asset overhead. Unused font files (`BERNIER_Distressed.ttf` at 1.34 MB and `BERNIER_Shade.ttf` at 44 KB) were removed.
3. **Responsive Image Sizes**: Configured responsive `sizes` properties on all Next.js `<Image fill>` layouts matching content grid bounds to avoid delivery of desktop-resolution payloads to mobile users.
4. **Hero Banner Preloading**: Added `priority` triggers to LCP images inside hero components to prompt browser preloads.

---

## 💎 Reusable Components

Below is a reference guide for shared component primitives:

### `ButtonWithBorder.jsx`
Renders a gold-bordered button or navigation link that shifts to a solid gold background on hover.
```jsx
import ButtonWithBorder from "@/components/ButtonWithBorder";

// Next.js routing link
<ButtonWithBorder name="Book a table" link={true} href="/book-table" className="px-8 py-3 text-xs" />

// HTML form submit button
<ButtonWithBorder name="Submit Message" type="submit" onClick={handleSubmit} />
```

### `DatePicker.jsx`
A wrapper that lazily initializes the `Pikaday` datepicker calendar on input focus. This client-side initialization avoids Next.js server-side hydration errors.
```jsx
import DatePicker from "@/components/DatePicker";
// value: string "YYYY-MM-DD", onChange: callback function
<DatePicker value={date} onChange={setDate} className="w-full bg-black/40 border border-golden/20 rounded-xl" />
```

### `Hero.jsx`
A layout section wrapper that holds page banner backdrops, radial darkening overlays, and titles.
```jsx
import Hero from "@/components/Hero";
import BannerImage from "@/assets/banners/home-banner.jpg";

<Hero banner={BannerImage} altText="Churrasco main dining room">
  <h1 className="font-monthoers text-7xl text-white">RESERVE A TABLE</h1>
</Hero>
```

### `Breadcrumbs.jsx`
Dynamically parses path segments utilizing Next.js `usePathname()` to output structured breadcrumb navigations and automatically inject a `BreadcrumbList` schema.

### `StyledBorder.jsx`
Draws a dividing border line embellished with a central gold-bordered skewed diamond decoration. Automatically hides on narrow screens.

---

## 🛠️ Development Workflow

Onboarding guide for adding new components, routes, or assets:

### Adding a New Page Route
1. Create a subfolder inside `src/app/` (e.g. `src/app/careers`).
2. Add a `page.jsx` file. Ensure it is a Server Component by default.
3. Import `constructMetadata` and export the page-specific SEO metadata.
4. Inject a JSON-LD structured schema script matching the page context.
5. Create an interactive wrapper component inside `src/components/careers/` if you need state handling (timers, forms, triggers).

### Adding a New Component
1. If the component is a shared layout primitive, place it in `src/components/`. If specific to a feature, place it in the appropriate route folder under `src/components/<feature-name>/`.
2. File naming must follow PascalCase.
3. Keep logic clean and isolate state interactions. Mark with `"use client"` only when interactive.
4. Document the accepted props using JSDoc.

### Adding an Image
1. For brand layouts, save the image under `src/assets/` and import it directly into your React component.
2. For backgrounds, use `<Image fill priority />` and specify a responsive `sizes="100vw"` attribute.
3. Optimize/compress assets into modern formats (WebP, AVIF) before committing to reduce network load.

### Adding a Navigation Link
1. Open [header_data.js](file:///d:/Work/churassco/src/constants/header_data.js).
2. Append a new path entry to the `headerLinks` array:
   ```javascript
   { title: "CAREERS", path: "/careers" }
   ```

---

## 📐 Coding Conventions

* **Naming Conventions**:
  * Folder routes: kebab-case (e.g. `chefs-special`)
  * Component files: PascalCase (e.g. `InteractiveMap.jsx`)
  * Hooks files: camelCase starting with `use` (e.g. `useBookTableForm.js`)
  * Helpers/libs: camelCase (e.g. `metadata.js`)
* **Import Order**:
  1. Node/framework modules (React, Next.js dynamic)
  2. External dependencies (Framer Motion, Swiper)
  3. Internal shared components (`@/components/...`)
  4. Constants and static helpers (`@/constants/`, `@/lib/...`)
  5. Styling files / local styles
* **TypeScript & Clean JavaScript**: Write pure static functions where possible, declare clean props, and avoid polluting React hooks with static details.

---

## 🧹 Maintenance Notes

* **Consistent Theming**: Always reuse Tailwind CSS theme variables (e.g., `text-golden`, `bg-brown`) rather than applying inline hardcoded color values.
* **Component Reusability**: Check if a primitive component matches your UI requirements (e.g., `ButtonWithBorder`) before creating a new one.
* **Isolate Client Hydration**: Use dynamic loaders for heavy modules, and lazy initialize DOM-dependent client libraries inside `"use client"` components to maintain zero-hydration mismatches.
* **Verify Analytics**: When adding a new interactive submission form, ensure GTM dispatches its dataLayer parameters inside submission hooks.
