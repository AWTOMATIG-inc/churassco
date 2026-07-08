# Design System Reference - Churrasco Restaurant Website

A comprehensive reference for the design system tokens, color palettes, local typography definitions, shadow presets, layouts, and motion guidelines.

---

## 🎨 Color Palette
The brand's color palette is defined in the Tailwind CSS theme inside `globals.css` and `tailwind.config` configuration options:

| Theme Token | Hex Value | Application / Role |
| :--- | :--- | :--- |
| `brown` | `#801818` | Primary background color (body pages). |
| `orange` | `#e8822d` | Highlight titles, interactive hovers, active tags, and accents. |
| `dark-brown` | `#8a3324` | Accents and deep gradients. |
| `golden` | `#b9a155` | Accent gold for subheadings, calendar borders, and premium buttons. |
| `dark-black` | `#100303` | Backgrounds for headers, footers, forms, and cards overlay. |
| `luxury-glass` | `rgba(26, 5, 5, 0.6)` | Glassmorphism card backdrop with `backdrop-blur-md` and `border-golden/25`. |

---

## ✍️ Typography Tokens
Churrasco imports four local web fonts to construct an editorial, high-end presentation style:

- **Primary Bold Header (`--font-monthoers`)**: Monthoers style. Used for prominent section headings. Characterised by uppercase text and wide letter spacing.
- **Distressed Bold Header (`--font-bernier`)**: Bernier font family (Regular, Distressed, Shade). Used for secondary uppercase headings and navigation lists.
- **Cursive Script Accent (`--font-island`)**: Island Moments. Used for lowercase, cursive accents, evoking handcrafted passion.
- **Readable Interface Body (`--font-helvetica`)**: Helvetica Now Text (Light, Regular, Medium, Bold). Used for body paragraphs, descriptions, input labels, and forms.

---

## 📐 Spacing & Layout
The project uses Tailwind's default spacing rules with consistent patterns across layouts:
- **Sections**: Vertical spacing uses `py-16` or `py-20` on mobile, scaling up to `py-24` or `py-32` on large desktop grids.
- **Containers**: Main responsive containers utilize `container` with a maximum width of `1440px` and adaptive paddings:
  ```css
  .container {
    margin-left: auto;
    margin-right: auto;
    max-width: 1440px;
    padding-left: 1.5rem;   /* px-6 on mobile */
    padding-right: 1.5rem;
  }
  @media (min-width: 768px) {
    .container {
      padding-left: 3rem;   /* md:px-12 */
      padding-right: 3rem;
    }
  }
  ```

---

## 🛡️ Border Radii & Shadow Tokens
- **Border Radii**:
  - `--radius-md`: `8px` (standard input elements)
  - `--radius-lg`: `12px` (standard buttons and small frames)
  - `--radius-xl`: `16px` (dropdown navigation modules)
  - `--radius-3xl`: `24px` (branch selection cards and forms)
  - `--radius-4xl`: `32px` (main map frame layout)
- **Shadow Tokens**:
  - `--shadow-luxury`: `0 20px 40px -10px rgba(0, 0, 0, 0.5), 0 0 20px rgba(185, 161, 85, 0.15)` (applied to glassmorphism cards)
  - `--shadow-glow`: `0 0 15px rgba(232, 130, 45, 0.4)` (applied on button hover states)
  - `--shadow-premium`: `0 10px 30px -5px rgba(232, 130, 45, 0.2)`

---

## 🎬 Motion Guidelines
Animations are implemented using **Framer Motion** to ensure hardware acceleration and premium responsiveness:
- **Transitions**: Smooth page content fades use `duration: 0.8` or `1.2`.
- **Card Hover Effects**: Smoothly scale cards by 1.02 (`whileHover={{ scale: 1.02 }}`) while transitioning border colors.
- **Map Transitions**: Toggle map views with absolute-positioned fades utilizing `<AnimatePresence mode="wait">` to prevent layout shifts.
- **Background Glows**: Ambient gold loops use standard CSS keyframe loops (`animate-pulse-slow`).
