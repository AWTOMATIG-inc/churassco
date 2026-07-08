# Architecture Guide - Churrasco Restaurant Website

This document covers the architectural style, component layers, rendering strategy, and dependency design of the Churrasco web application.

---

## 🏗️ Architectural Style
The project is built on **Next.js 16 (App Router)**. It adheres to a decoupled, modular design pattern:
- **Server Components (RSC)**: Deliver instant page loading, optimize SEO, and inject structured JSON-LD schemas at the document level.
- **Client Components (`"use client"`)**: Isolated to components handling state (forms, filters), interactive elements (Swiper sliders, dynamic maps, dynamic calendars), or browser APIs (Audio Context, scroll listeners).
- **Static Assets Layer**: Served directly from the `/public` folder for faster CDNs loading.

```mermaid
graph TD
    Root[RootLayout: layout.js]
    Root --> Provider[HeaderContextProvider]
    Provider --> Header[Header.jsx Client]
    Provider --> Page[Page Route Server]
    Provider --> Footer[Footer.jsx Server/Client]
    
    Page --> ServerSEO[SEO Metadata & LD+JSON]
    Page --> ClientContent[Interactive Content Client Wrapper]
    ClientContent --> Framer[Framer Motion Animations]
    ClientContent --> Form[Form Hooks & Inputs]
```

---

## ⚡ Rendering Strategy
The application employs **Static Site Generation (SSG)** by default:
- Routes compile during production build time into static HTML files (`.html`) accompanied by optimized JSON payloads for Next.js prefetching.
- When a user hovers over a navigation link, Next.js prefetches the static page assets in the background, making transitions feel instantaneous.
- **No SSR Database overhead**: Static data stores are managed locally inside the codebase constants (`src/constants/`).

---

## 🧩 Component & Hydration Boundaries

To maintain high performance and low bundle sizes, client component boundaries are set intentionally:

| Component File | Role | Boundary Type | Key Reason |
| :--- | :--- | :--- | :--- |
| `src/app/layout.js` | Root Document HTML structure | **Server Component** | Exports root fonts and meta tags |
| `src/components/Header.jsx` | Navigation, dropdowns, hamburger menu | **Client Component** | Listens to scroll events and holds toggle state |
| `src/components/Footer.jsx` | Brand signature and footer links | **Server Component** | Plain presentation without interactive state |
| `src/components/DatePicker.jsx` | Calendar inputs | **Client Component** | Dynamically lazyloads Pikaday on client |
| `src/components/contact/ContactContent.jsx` | Main contact layout wrapper | **Client Component** | Coordinates branch selections and scrolls to map |
| `src/components/home/AudioPlayer.jsx` | Background atmospheric player | **Client Component** | Controls audio DOM elements |

---

## 📦 Core Shared Modules & Utilities

1. **SEO Metadata Constructor (`src/lib/metadata.js`)**:
   Provides a reusable utility wrapper around Next.js's metadata config, returning OpenGraph tags, alternate URLs, and crawler indexation defaults.
2. **GTM Tracking Dispatcher (`src/lib/gtm.js`)**:
   Safely exposes a dataLayer dispatcher that checks for `window` availability to prevent Node SSR exceptions.
3. **Typography variables mapping (`src/app/layout.js`)**:
   Uses `next/font/local` to register Bernier, Monthoers, Island, and Helvetica fonts, exposing them as CSS variables (`--font-*`) attached to the HTML class list.
