# Performance Guide - Churrasco Restaurant Website

A guide to the optimization techniques implemented across the Churrasco web application to maintain fast load times and high Core Web Vitals scores.

---

## ⚡ Image Optimizations
The site utilizes Next.js's native `<Image>` components to resize and compress static assets:
- **Formats**: Converts JPG and PNG images into modern formats (like WebP) dynamically.
- **Priority Loading**: Banners visible above-the-fold (such as the main hero banner on the Home page) utilize `priority={true}` to prevent layout shifts:
  ```jsx
  <Image
    src={banner}
    alt={altText}
    priority={true}
    fill
    className="object-cover"
  />
  ```
- **Lazy Loading**: Non-critical images default to lazy-loading, starting downloads only as the user scrolls them into focus.

---

## 📅 Dynamic Component Lazy-Loading
To reduce initial javascript bundle size, third-party library dependencies are loaded dynamically on demand.

### Pikaday dynamic imports inside `DatePicker.jsx`
Instead of including Pikaday inside the global document payload, the calendar library is imported asynchronously inside a client-side `useEffect` callback:
```javascript
useEffect(() => {
  let picker;
  (async () => {
    // Dynamic import loaded on demand
    const Pikaday = (await import("pikaday")).default;
    picker = new Pikaday({
      field: inputRef.current,
      format: "YYYY-MM-DD",
      // ...
    });
  })();
  return () => { picker && picker.destroy(); };
}, []);
```
This isolates Pikaday bundle overhead exclusively to booking workflows.

---

## ✍️ Font Optimization & Layout Shift Prevention
Custom local fonts are registered using `next/font/local` in `layout.js` with swap display configuration:
- **Font-Display Swap**: `display: "swap"` instructs the browser to show a fallback system font while loading custom fonts, preventing invisible text (FOIT).
- **CSS Variables**: Registers fonts as custom CSS variables (`--font-bernier`, `--font-helvetica`, etc.) attached to the HTML class list, avoiding custom CSS `@font-face` loads.
