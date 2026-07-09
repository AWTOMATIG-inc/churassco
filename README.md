# Churrasco Restaurant Website

An authentic Brazilian flame-grilled Rodízio barbecue steakhouse web application. Built as a high-performance, responsive Next.js marketing and concierge reservation application with premium visual designs, local typography, interactive branch selection maps, and Google Tag Manager (GTM) analytics mapping.

---

## 🛠️ Technology Stack

- **Core Framework**: [Next.js v16](https://nextjs.org/) (App Router, static site generation, and dynamic dynamic imports).
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using inline `@theme` directives and custom utility definitions).
- **Animations**: [Framer Motion](https://www.framer.com/motion/) (smooth parallax scrolls, card elevation shifts, accordion reveals, and route fade transitions).
- **Interactive Map**: Embedded Google Maps iframe with dynamic styling and toggle coordinates.
- **Date Picker**: Chilled client-side dynamic lazy-loaded [Pikaday](https://github.com/Pikaday/Pikaday) calendar.
- **Marquees & Sliders**: [Swiper CSS](https://swiperjs.com/) and [React Fast Marquee](https://www.react-fast-marquee.com/).
- **Analytics & Tracking**: Google Tag Manager (`@next/third-parties/google`) with structured dataLayer actions.

---

## ✨ Features

1. **Premium Responsive Design**: Glassmorphism elements (`luxury-glass`), gold borders (`hover:border-golden`), and mobile-first responsiveness.
2. **Tableside Booking Concierge**: Multi-party size, date picker, and hour configurations with client-side GTM dispatching.
3. **Dynamic Branch Showcase**: Supports multiple branch selections (Khilgaon Flagship & Gulshan Atelier preview), dynamically updates Google Map views, and redirects to direction coordinates.
4. **Accordion-Based Assistance**: Interactive FAQ guide resolving common parking, pricing, and event questions.
5. **Technical SEO Inclusions**: Automated alternates, robots.txt directives, canonical paths, and LD+JSON schema configurations.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js 18.x** or higher installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/AWTOMATIG-inc/churassco.git
   cd churassco
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables. Create a `.env` file in the root directory:
   ```env
   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
   ```

### Local Development

To run the development server with Next.js Turbopack:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Production Testing

To build the static application and verify server configurations:
```bash
npm run build
npm run start
```

---

## 📁 Repository Overview

```text
churassco/
├── docs/                      # Comprehensive developer handbook docs
├── public/                    # Static assets (images, fonts, audio)
└── src/
    ├── app/                   # Next.js App Router directories and layouts
    ├── assets/                # Local graphic image imports
    ├── components/            # Shared UI components and section blocks
    ├── constants/             # Centralized menu data and header/footer configurations
    ├── context/               # Global React contexts (e.g. Header contexts)
    ├── hooks/                 # Reusable custom React hooks
    └── lib/                   # Shared utility modules (metadata, tracking)
```

---

## 📖 Developer Handbook & Reference

For in-depth details about architecture, conventions, styling, and extendability, refer to our technical documentation inside the `/docs` directory:

1. **[Project Overview](./docs/PROJECT_OVERVIEW.md)**: Product purpose, core user journeys, and supported platforms.
2. **[Architecture](./docs/ARCHITECTURE.md)**: Server vs. Client component breakdown, dependencies, and state ownership.
3. **[Folder Structure](./docs/FOLDER_STRUCTURE.md)**: Responsibilities and conventions for workspace directories.
4. **[Design System](./docs/DESIGN_SYSTEM.md)**: Color keys, spacing, typography scales, and shadows.
5. **[Component Guide](./docs/COMPONENT_GUIDE.md)**: Documentation of core reusable UI primitives.
6. **[Routing Guide](./docs/ROUTING.md)**: Sitemap layout, route groups, and metadata strategy.
7. **[State Management](./docs/STATE_MANAGEMENT.md)**: Header state, form lifecycle, and context scopes.
8. **[Data Flow](./docs/DATA_FLOW.md)**: Form validations, UI updates, and analytics dispatch pipelines.
9. **[API Reference](./docs/API_DOCUMENTATION.md)**: Analytics data layers and mock form configurations.
10. **[SEO Guide](./docs/SEO.md)**: Structured schemas, metadata construction, and crawlers configuration.
11. **[Performance](./docs/PERFORMANCE.md)**: Font loading, image optimization, dynamic imports, and compilation settings.

12. **[Styling conventions](./docs/STYLING_GUIDE.md)**: Tailwind v4 usage, inline configurations, and custom utility classes.
13. **[Content Management](./docs/CONTENT_MANAGEMENT.md)**: Editing menus, branch addresses, schedules, and text copies.
14. **[Deployment](./docs/DEPLOYMENT.md)**: Building and hosting configurations.
15. **[Environment Variables](./docs/ENVIRONMENT_VARIABLES.md)**: Configuration keys reference.
16. **[Development Guide](./docs/DEVELOPMENT_GUIDE.md)**: Git branching, commit guidelines, and naming conventions.
17. **[Testing Blueprint](./docs/TESTING.md)**: Recommended frameworks, unit testing, and E2E specs.
