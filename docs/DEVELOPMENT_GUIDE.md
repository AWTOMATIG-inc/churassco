# Development Guide - Churrasco Restaurant Website

Onboarding guide for setting up, building, and contributing to the Churrasco web application.

---

## 💻 System Requirements
- **Runtime environment**: Node.js 18.x or higher
- **Package Manager**: npm 9.x or higher
- **Text Editor**: VS Code (recommended, with ESLint and Tailwind extensions)

---

## 🛠️ Local Environment Setup

1. **Clone the project repository**:
   ```bash
   git clone https://github.com/AWTOMATIG-inc/churassco.git
   cd churassco
   ```
2. **Install node dependencies**:
   ```bash
   npm install
   ```
3. **Configure local environment variables**:
   Create a `.env` file in the root folder and define the Tag Manager container ID:
   ```env
   NEXT_PUBLIC_GTM_ID=GTM-N843G7V
   ```
4. **Start the local development server**:
   We use Next.js Turbopack for faster build compile cycles:
   ```bash
   npm run dev
   ```
5. **Preview**: Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📐 Coding Conventions & Guidelines

To maintain code consistency, all developers must adhere to these structural guidelines:

### 1. Naming Conventions
- **Component Files**: Use PascalCase (e.g. `ContactForm.jsx`, `ButtonWithBorder.jsx`).
- **Hooks Files**: CamelCase prefixed with `use` (e.g. `useBookTableForm.js`).
- **Route Folders**: Kebab-case (e.g. `chefs-special`, `about-us`).
- **Helper Utilities**: CamelCase (e.g. `metadata.js`, `gtm.js`).

### 2. Component Structure
- Render pages as **Server Components** by default. Place interactive state management code, timers, or dynamic scroll listeners inside dedicated subcomponents marked with `"use client"`.
- Use JSDoc comments to document props, parameter types, and dynamic modules imports.
- Rely on shared UI primitives located in `src/components/` (like `ButtonWithBorder` or `Hero`) rather than recreating ad-hoc inline layouts.

### 3. Styling Guidelines
- Write styles using Tailwind utility classes.
- Access theme variables (such as `--color-golden` or `--color-orange`) defined in `globals.css` rather than hardcoding static hex colors.
- Ensure all layouts are mobile-first, using responsive design prefixes (`md:`, `lg:`) to scale layouts for larger screens.
