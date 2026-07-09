# Content Management - Churrasco Restaurant Website

A developer's guide to updating copy, menus, location coordinates, hours, navigation menus, and media assets.

---

## 🍽️ Restaurant Menu Configurations

### 1. Beverages, Desserts, Platters, Noodles, and Salad Items
The menu categories are configured as static array variables inside their respective page routes inside the `src/app/menu/` directory:

| Menu Category | Content File | Key Variable Arrays |
| :--- | :--- | :--- |
| **Beverages** | [page.jsx](file:///d:/Work/churassco/src/app/menu/beverages/page.jsx) | `coldDrinks`, `hotDrinks` |
| **Bread & Dessert** | [page.jsx](file:///d:/Work/churassco/src/app/menu/bread-and-dessert/page.jsx) | `breadItems`, `dessertItems` |
| **Fish & Platters** | [page.jsx](file:///d:/Work/churassco/src/app/menu/fish-and-platters/page.jsx) | `fishItems`, `platterItems` |
| **Noodles & Pasta** | [page.jsx](file:///d:/Work/churassco/src/app/menu/noodles-and-pasta/page.jsx) | `noodleItems`, `pastaItems` |
| **Salad & Kebab** | [page.jsx](file:///d:/Work/churassco/src/app/menu/salad-and-kebab/page.jsx) | `saladItems`, `kebabItems` |

#### How to update menu items:
Open the respective page file, locate the configuration array, and modify item attributes (`name`, `price`, `desc`):
```javascript
const coldDrinks = [
  { 
    name: "Lassi", 
    price: "৳ 280", 
    desc: "Traditional yogurt blend flavored with sweet rosewater and cardamom." 
  },
  // Add new items here
];
```

### 2. Chef's Special Items
Chef recommendations, pricing, tags, and cover images are managed inside:
- **Constants file**: [chefs-special.js](file:///d:/Work/churassco/src/constants/chefs-special.js).

---

## 📍 Locations, Hours, and contact details

### 1. Branch Directory & Map Embeds
Location lists, hours, addresses, emails, directions coordinates, and FAQs are managed inside:
- **Constants file**: [contact_data.js](file:///d:/Work/churassco/src/constants/contact_data.js).

### 2. Global Footer Information
Global social links (Facebook, Instagram), support email address, and flagship coordinates displayed in the footer are hardcoded inside:
- **Footer component**: [Footer.jsx](file:///d:/Work/churassco/src/components/Footer.jsx).

---

## 🔗 Navigation Links
Header and mobile menu sitemap links are managed inside:
- **Header Constants file**: [header_data.js](file:///d:/Work/churassco/src/constants/header_data.js).

---

## 🖼️ Media & Static Graphic Assets
- **SVG Vector Graphics**: Handled directly as inline React components inside [SvgIcons.jsx](file:///d:/Work/churassco/src/components/SvgIcons.jsx).
- **Public Assets (Fonts, Audio, Favicons)**: Stored in `/public/` and served as absolute paths.
- **Next.js Image Imports**: Stored in `src/assets/` and imported as local static resources to leverage Next.js image scaling optimizations.
