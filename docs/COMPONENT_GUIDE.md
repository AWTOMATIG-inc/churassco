# Component Reference Guide - Churrasco Restaurant Website

Documentation of the shared reusable components located in `src/components/`.

---

## 🔘 ButtonWithBorder.jsx

### Purpose
The primary interactive button. Supports standard action clicks or Link-based navigation. Handles transitions into gold fill and brown text.

### Properties
- `name` (String, Required): Text displayed inside the button.
- `link` (Boolean, Optional): Renders a Next.js `<Link>` when `true`, otherwise renders a `<button>`.
- `href` (String, Optional): Target path if `link` is set to `true`.
- `className` (String, Optional): Custom styling classes applied directly to the button element.
- `parentClass` (String, Optional): Custom styling classes applied to the outer wrapper `div`.

### Code Sample
```jsx
import ButtonWithBorder from "@/components/ButtonWithBorder";

// As a routing navigation link:
<ButtonWithBorder
  name="Book a table"
  link={true}
  href="/book-table"
  className="px-8 py-3 text-xs"
/>

// As a button submit handler:
<ButtonWithBorder
  name="Submit Form"
  type="submit"
  onClick={handleSubmit}
/>
```

---

## 📅 DatePicker.jsx

### Purpose
An input wrapper that dynamically loads `Pikaday` on focus. This dynamic loading eliminates SSR hydration mismatches since the document model dependencies are loaded on demand by the browser.

### Properties
- `value` (String, Required): Current selected date string formatted as `YYYY-MM-DD`.
- `onChange` (Function, Required): Callback event handler triggered with `(dateString)`.
- `className` (String, Optional): Input layout class configuration.

### Code Sample
```jsx
import DatePicker from "@/components/DatePicker";
import { useState } from "react";

const [date, setDate] = useState("");
<DatePicker
  value={date}
  onChange={setDate}
  className="w-full bg-black/40 border border-golden/20 rounded-xl py-3 px-4 text-white"
/>
```

---

## 🧭 Breadcrumbs.jsx

### Purpose
A dynamic route path indicator. Extracts segments using Next.js `usePathname()`, translates names into uppercase labels, structures sitemaps index locations, and automatically injects an SEO-optimized JSON-LD schema payload.

### Properties
- None (inherits the active route segment structure dynamically).

---

## 🖼️ Hero.jsx

### Purpose
A structural banner component serving as a page intro section. Handles background scaling, parallax layouts, and dark radial gradient overlays to support high readability.

### Properties
- `children` (ReactNode, Required): Titles, text, or action links to overlay on the banner.
- `banner` (StaticImageData/String, Required): Graphic background asset.
- `altText` (String, Required): Accessible description text.

### Code Sample
```jsx
import Hero from "@/components/Hero";
import BannerImage from "@/assets/banners/home-banner.jpg";

<Hero banner={BannerImage} altText="Churrasco main dining room">
  <h1 className="font-monthoers text-7xl uppercase text-white">RESERVE A TABLE</h1>
</Hero>
```

---

## 💎 StyledBorder.jsx

### Purpose
A separation divider. Draws a horizontal thin line across the container centered with a gold-bordered skew accent.
- Renders an orange skewed diamond using `<OrangeRectIcon />`.
- Spans full-width on desktops, and is automatically hidden (`hidden md:block`) on mobile viewport cards.
