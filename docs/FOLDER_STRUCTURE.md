# Folder Structure - Churrasco Restaurant Website

A comprehensive map of the project's folder layout, file organization conventions, and directories.

---

## 📁 Directory Architecture Tree

```text
churassco/
├── docs/                      # Technical Markdown handbook documents
├── public/                    # Raw static assets served directly by the web server
│   ├── audio/                 # Background music files
│   ├── fonts/                 # Local font ttf/otf collections
│   └── images/                # Static brand graphics and menus
└── src/
    ├── app/                   # App Router pages, global styles, and layouts
    │   ├── about-us/          # /about-us route
    │   ├── book-table/        # /book-table route
    │   ├── chefs-special/     # /chefs-special route
    │   ├── contact/           # /contact route
    │   └── menu/              # Nested sitemap routes (/menu/beverages, etc.)
    ├── assets/                # Local graphic image components imported by Next.js
    ├── components/            # Reusable React components grouped by feature area
    │   ├── about/             # Subcomponents for the About Us page
    │   ├── bookTable/         # Form components for reservations
    │   ├── chefs-special/     # Slider and menu panels for chefs pages
    │   ├── contact/           # Branch directory, maps, and inquiries form
    │   └── home/              # Audio player, review sliders, and home visuals
    ├── constants/             # Static arrays (menus list, FAQ records, header links)
    ├── context/               # Global state contexts (Header context)
    ├── hooks/                 # Reusable client hooks (form handlers)
    └── lib/                   # Shared libraries (GTM logging, SEO metadata generators)
```

---

## 🧭 Directory Guidelines & Responsibilities

### 📦 `src/app/`
- **Purpose**: Defines route paths, layouts, sitemaps, robots rules, and global CSS files.
- **Rules**: Pages should remain Server Components by default to maintain page loading speeds and SEO metadata exports. Import interactive content wrappers from `src/components/`.
- **Naming Conventions**: Folders must use kebab-case (e.g., `about-us`, `chefs-special`). Files must use Next.js App Router names: `page.jsx`, `layout.js`, `not-found.js`.

### 🧩 `src/components/`
- **Purpose**: Houses reusable visual elements and section-level UI blocks.
- **Subdirectories**: Organize subcomponents inside directory folders named after the route they belong to (e.g., `components/contact/`). Shareable utilities or primitives go directly into `src/components/` (e.g., `ButtonWithBorder.jsx`).
- **Naming Conventions**: React component files must use PascalCase (e.g., `ContactForm.jsx`, `InteractiveMap.jsx`).
- **Anti-Patterns**: Never place raw data files, constants, or raw SVG objects directly here. Export SVGs from `src/components/SvgIcons.jsx` or import constants from `src/constants/`.

### 📂 `src/constants/`
- **Purpose**: A single source of truth for static data such as menus, FAQs, navigation lists, and contact coordinates.
- **Naming Conventions**: Use snake_case or kebab-case for filenames, and write uppercase variables (e.g., `HeaderLinks` in `header_data.js`).
- **Anti-Patterns**: Never import React hooks or context managers inside constants. Constants must be pure static JS configurations.

### 🔌 `src/hooks/`
- **Purpose**: Manages isolated React hook state logic, validations, and effects.
- **Naming Conventions**: Filenames and function names must begin with `use` (e.g., `useBookTableForm.js`).

### 📚 `src/lib/`
- **Purpose**: House general-purpose library adapters, analytics utilities, and SEO configuration builders.
- **Anti-Patterns**: Never place UI styling declarations or components here. Keep operations pure and framework-agnostic.
