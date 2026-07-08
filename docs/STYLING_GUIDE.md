# Styling Guide - Churrasco Restaurant Website

A reference for Tailwind CSS v4 conventions, theme tokens mapping, custom components styling, and responsive layouts.

---

## 🎨 Tailwind CSS v4 Setup
The application utilizes Tailwind CSS v4. Instead of a separate `tailwind.config.js` file, configurations are loaded directly inside the CSS stylesheet `src/app/globals.css` using the `@theme inline` directive:

```css
@import "tailwindcss";

@theme inline {
  --font-bernier: var(--font-bernier), sans-serif;
  --font-monthoers: var(--font-monthoers), monospace;
  --font-helvetica: var(--font-helvetica), sans-serif;
  --font-island: var(--font-island), cursive;
  
  --color-brown: #801818;
  --color-orange: #e8822d;
  --color-dark-brown: #8a3324;
  --color-golden: #b9a155;
  
  --shadow-luxury: 0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 20px rgba(185, 161, 85, 0.15);
  --shadow-glow: 0 0 15px rgba(232, 130, 45, 0.4);
}
```

---

## 💎 Custom Class Names & Utilities
To maintain consistency and reduce duplication, common layout and visual styles are bundled into class definitions:

### 1. Glassmorphism Card Style (`.luxury-glass`)
Provides a luxury translucent panel backdrop:
```css
.luxury-glass {
  @apply bg-black/80 backdrop-blur-md border border-white/10 shadow-luxury;
}
```

### 2. Interactive Gold Borders (`.luxury-border-golden`)
Smooth color change for borders on hover actions:
```css
.luxury-border-golden {
  @apply border-2 border-golden/55 hover:border-golden transition-all duration-300;
}
```

### 3. Focus Indicator Style (`.focus-outline-premium`)
Sleek gold-tint outline focus transitions:
```css
.focus-outline-premium {
  @apply focus:outline-none focus:ring-1 focus:ring-golden/50 focus:border-golden transition-all duration-300;
}
```

---

## 📱 Responsive Styling Conventions
Design files adhere to **mobile-first** responsive parameters:
- **Mobile default**: Custom layout classes default to single-column configurations, and paddings default to mobile parameters.
- **Responsive prefixes**: Adjust columns and components widths incrementally using standard responsive prefixes (e.g. `md:grid-cols-2 lg:grid-cols-3` or `sm:px-8 lg:px-16`).
- **Breakpoint Token Extension**: A custom micro-mobile breakpoint (`xxs: 350px`) is configured inside the theme for narrow-width displays.
