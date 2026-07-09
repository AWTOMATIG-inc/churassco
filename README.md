# Churrasco Restaurant Website

An authentic Brazilian flame-grilled Rodízio barbecue steakhouse web application. Built as a high-performance, responsive Next.js marketing and concierge reservation application with premium visual designs, local typography, interactive branch selection maps, and Google Tag Manager (GTM) analytics tracking.

---

## 🎯 Project Overview

* **Project Name**: Churrasco
* **Description**: A premium, luxury digital touchpoint representing a high-end Brazilian steakhouse in Dhaka.
* **Purpose**: Designed to showcase the restaurant's culinary offerings, introduce the Rodízio tableside service ritual, display location-specific coordinates and business hours, and offer a frictionless, dynamic reservation wizard for dining table bookings.

---

## ✨ Features

* **Responsive UI**: A luxury, mobile-first design that adapts from small mobile screens to ultra-wide 4K displays. Uses custom glassmorphism panels (`luxury-glass`), gold borders (`hover:border-golden`), custom fonts, and smooth parallax scrolling.
* **Online Table Reservation**: A multi-step booking request wizard allowing users to select party sizes (with custom input support), calendar dates (lazy-loaded client-side Pikaday picker), and dining slots, dispatching analytics upon request.
* **Dynamic Menu Showcase**: Paginated menu categories (Beverages, Bread & Desserts, Fish & Platters, Noodles & Pasta, Salad & Kebabs) displaying catalogued items, prices, descriptions, and premium food previews.
* **Chef's Specials**: Interactive slider panel showcasing signature recipes, details, tags, and pricing with smooth swiper controls.
* **About Page**: Brand storytelling detailing historical milestones, chef credentials, core values, awards, and testimonials.
* **Contact Page**: A branch selection directory coordinating multiple locations (Khilgaon Flagship & Gulshan Atelier). Selecting a branch dynamically swaps grayscale, double-bordered embedded Google Map frames and adjusts coordinates.
* **SEO Optimization**: Automated meta titles, alternates, canonical URL tags, crawler indexation controls, and injected JSON-LD schema objects (Organization, Restaurant, WebSite, Menu, BreadcrumbList).
* **Sitemap & Robots**: Pre-generated dynamic XML sitemaps and custom crawler exclusion rules (via `robots.js`).
* **Performance Optimization**: Dynamic lazy loading for below-the-fold component blocks, WOFF2 font subsetting/compression, and explicit responsive image sizing to maximize Lighthouse scores.
* **Accessibility**: Screen-reader friendly alt attributes on graphic assets and semantic HTML5 structures.

---

## 🛠️ Tech Stack

* **Core Framework**: [Next.js v16](https://nextjs.org/) (App Router, Static Site Generation, Dynamic Imports).
* **UI Library**: [React v19](https://react.dev/) & [React DOM v19](https://react.dev/).
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using inline `@theme` directives and custom utility definitions).
* **Animations**: [Framer Motion](https://www.framer.com/motion/) (parallax scrolls, card expansions, fade transitions, and route animations).
* **Interactive Map**: Google Maps Embed API integration.
* **Date Picker**: Client-side lazy-loaded [Pikaday](https://github.com/Pikaday/Pikaday) calendar.
* **Sliders & Marquees**: [Swiper](https://swiperjs.com/) and [React Fast Marquee](https://www.react-fast-marquee.com/).
* **Analytics**: Google Tag Manager (`@next/third-parties/google`) with structured browser dataLayer event tracking.

---

## 🚀 Getting Started

### Installation

Install all required node package dependencies:
```bash
npm install
```

### Development

Start the local Next.js Turbopack development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to preview the site.

### Production Build

Build the static site optimizations and verify server configurations locally:
```bash
npm run build
npm run start
```
The production server will run on port `3001` (configured via `package.json`).

---

## 📁 Project Structure

For a comprehensive guide to the folder hierarchy, component boundaries, routing maps, design tokens, and technical guides, please refer to:
* **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)**

---

## 🔑 Environment Variables

The application requires the following configuration key defined in the root directory:

| Variable Name | Description | Required? | Example Value | Scope |
| :--- | :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager Container ID. Used to load the GTM library and dispatch analytics. | **Required** | `GTM-N843G7V` | Client & Server |

To set up locally, create a `.env` file in the root of the project:
```env
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```
> [!WARNING]
> Do not add actual server credentials or private APIs keys inside files prefixed with `NEXT_PUBLIC_`, as they are exposed directly to the client browser bundle.

---

## 📜 Available Scripts

Run these scripts from the project root using `npm run <script-name>`:

* **`dev`**: Starts the local development server utilizing Next.js Turbopack on `http://localhost:3000`.
* **`build`**: Compiles Javascript chunks, minifies stylesheets, subset compresses local fonts, and builds static page routes.
* **`start`**: Runs the compiled production application locally on `http://localhost:3001`.
* **`lint`**: Runs ESLint code quality checks to enforce formatting and syntax standards.

---

## ☁️ Deployment

### Vercel (Recommended)
1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Connect your Git repository containing the project.
3. Keep the default presets (Framework: Next.js, Build: `next build`, Output: `.next`).
4. Configure the Environment Variable: `NEXT_PUBLIC_GTM_ID`.
5. Click **Deploy**. Vercel will host the static assets on its global CDN and build preview links for pull requests.

### VPS (Virtual Private Server)
1. Clone the repository on the target Linux system and install dependencies:
   ```bash
   npm ci --omit=dev
   ```
2. Compile the production bundle:
   ```bash
   npm run build
   ```
3. Keep the Next.js process running permanently using PM2 process manager:
   ```bash
   pm2 start npm --name "churrasco-website" -- run start
   ```
4. Configure Nginx as a reverse proxy, forwarding port `80`/`443` incoming requests to `http://localhost:3001`.

---

## 📐 Development Guidelines

* **Prefer Server Components (RSC)**: Keep page routes as server components by default to maximize SEO extraction and minimize the Javascript payload sent to browsers.
* **Client Components Boundary**: Place dynamic interactivity (sliders, maps, calendar inputs, audio contexts) inside specialized client component boundaries marked with `"use client"`.
* **Follow the Design System**: Rely on the color palettes, spacing constraints, and typography variables mapped in `globals.css` rather than hardcoding static hex colors or spacings.
* **Keep SEO Consistent**: Export metadata dynamically using the `constructMetadata` library helper and inject structured JSON-LD scripts into page bodies.
* **Use TypeScript Strictly**: (If applicable) Keep type declarations modular and avoid compiler exemptions.

---

## 📄 License

This project is private and proprietary. All rights reserved.
