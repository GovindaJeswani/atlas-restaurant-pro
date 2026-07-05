# Customization Guide

This guide covers everything you need to customize the Atlas Restaurant Pro template for your business.

---

## 1. Restaurant Content

All text content is in a single file: `src/data/restaurant.ts`

### Basic Info

```typescript
export const restaurantInfo: RestaurantInfo = {
  name: "Your Restaurant Name",
  tagline: "Your tagline here",
  description: "Your description...",
  address: "Your address",
  phone: "+1 (555) 123-4567",
  email: "hello@yourrestaurant.com",
  whatsapp: "+15551234567", // Numbers only, with country code
  // ...
};
```

### Menu Items

Add, remove, or edit menu items in the `menuCategories` array:

```typescript
{
  id: "unique-id",
  name: "Dish Name",
  description: "Short description of the dish",
  price: 24,
  category: "starters",
  isVegetarian: true,  // Shows green badge
  isSpicy: false,       // Shows red badge
  isPopular: true,      // Shows gold badge
}
```

### Testimonials

Edit the `testimonials` array with real customer reviews.

### Gallery

Update `galleryImages` with your actual image paths (placed in `public/images/`).

---

## 2. Colors

The template uses Tailwind's **amber** color palette as the primary brand color.

To change it globally:

1. Open your editor's find-and-replace (Cmd+Shift+H / Ctrl+Shift+H)
2. Search: `amber`
3. Replace with your preferred color: `emerald`, `rose`, `violet`, `sky`, `indigo`, etc.

This covers buttons, accents, hover states, decorative elements, and badges.

---

## 3. Fonts

The template uses **Inter** from Google Fonts.

To change it, edit `src/app/layout.tsx`:

```typescript
import { Playfair_Display } from "next/font/google";

const font = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-custom",
});
```

Then update the `body` className to use your new variable.

---

## 4. Images

### Hero Background

In `src/components/sections/hero.tsx`, replace the gradient background:

```tsx
import Image from "next/image";

// Replace the placeholder div with:
<Image src="/images/hero.jpg" alt="" fill className="object-cover" priority />
```

### Gallery

Place images in `public/images/` and update paths in `src/data/restaurant.ts`.

### Recommended Image Sizes

| Image | Size | Format |
|---|---|---|
| Hero | 1920x1080 | JPG/WebP |
| Gallery | 800x800 | JPG/WebP |
| About | 800x1000 | JPG/WebP |
| OG Image | 1200x630 | JPG |

---

## 5. Navigation Links

Edit the `navLinks` array in `src/components/layout/navbar.tsx`:

```typescript
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  // Add or remove links here
];
```

---

## 6. Social Media Links

Update in `src/data/restaurant.ts`:

```typescript
socialLinks: [
  { platform: "Instagram", url: "https://instagram.com/yourhandle", icon: "instagram" },
  { platform: "Facebook", url: "https://facebook.com/yourpage", icon: "facebook" },
  // ...
],
```

Supported icons: `instagram`, `facebook`, `twitter`, `star`

---

## 7. Google Maps

Replace the `mapEmbedUrl` in `src/data/restaurant.ts`:

1. Go to Google Maps
2. Search your restaurant
3. Click "Share" > "Embed a map"
4. Copy the `src` URL from the iframe code
5. Paste it as the `mapEmbedUrl` value

---

## 8. WhatsApp Integration

The WhatsApp button opens a pre-filled chat. Update:

- `whatsapp` field in restaurant info (phone number with country code, no symbols)
- Pre-filled message in `src/components/sections/contact.tsx`

---

## 9. SEO

### Meta Tags

Edit the `metadata` export in `src/app/layout.tsx`.

### Structured Data

Edit `src/components/seo/structured-data.tsx` with your restaurant's real information.

### Sitemap

Update the base URL in `src/app/sitemap.ts`.

---

## 10. Dark Mode Default

The template defaults to dark mode. To default to light mode:

In `src/lib/theme-context.tsx`, change:

```typescript
const [theme, setTheme] = useState<Theme>("light"); // Change from "dark" to "light"
```

And in `src/app/layout.tsx`:

```html
<html lang="en" className="light" ...>
```
