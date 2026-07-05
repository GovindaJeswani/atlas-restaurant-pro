# Atlas Restaurant Pro

A premium, production-ready restaurant landing page template built with Next.js 16, Tailwind CSS 4, and TypeScript.

**Perfect for:** Restaurants, cafes, bistros, fine dining establishments, and food businesses.

---

## Features

- Responsive design (mobile-first)
- Dark / Light mode with system preference detection
- Animated sections with Framer Motion
- Interactive menu with category filtering
- Photo gallery with lightbox
- Customer testimonials with ratings
- Reservation form with validation
- WhatsApp integration for quick bookings
- Google Maps embed
- Newsletter signup
- SEO optimized (meta tags, Open Graph, structured data, sitemap)
- Accessible (ARIA labels, focus states, semantic HTML)
- Performance optimized (font optimization, image formats, compression)

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16 | React framework |
| Tailwind CSS | 4 | Utility-first styling |
| TypeScript | 5 | Type safety |
| Framer Motion | Latest | Animations |
| Lucide React | Latest | Icons |

---

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
atlas-restaurant-pro/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── globals.css         # Global styles & Tailwind config
│   │   ├── layout.tsx          # Root layout with SEO metadata
│   │   ├── page.tsx            # Home page
│   │   ├── sitemap.ts          # Auto-generated sitemap
│   │   └── robots.ts           # Robots.txt config
│   ├── components/
│   │   ├── layout/             # Navbar, Footer
│   │   ├── sections/           # Hero, About, Menu, Gallery, Testimonials, Contact
│   │   ├── seo/                # Structured data (JSON-LD)
│   │   └── ui/                 # Reusable: Button, Container, SectionHeading
│   ├── data/                   # Restaurant data (easy to customize)
│   │   └── restaurant.ts       # All content lives here
│   ├── lib/                    # Utilities, theme context
│   └── types/                  # TypeScript interfaces
├── docs/                       # Documentation
│   ├── CUSTOMIZATION.md        # How to customize
│   └── DEPLOYMENT.md           # How to deploy
├── public/                     # Static assets (images go here)
└── ai-prompts/                 # AI content generation prompts
```

---

## Customization

All restaurant content is centralized in `src/data/restaurant.ts`. You can change:

- Restaurant name, tagline, description
- Address, phone, email, WhatsApp number
- Business hours
- Social media links
- Menu items and categories
- Testimonials
- Gallery images

### Changing Colors

The primary color is **amber**. To change it, find-and-replace `amber` with your preferred Tailwind color (e.g., `emerald`, `rose`, `indigo`) across the component files.

### Changing Fonts

Edit `src/app/layout.tsx` and swap the `Inter` import with any Google Font.

### Adding Images

1. Place images in `public/images/`
2. Update `src/data/restaurant.ts` with the correct paths
3. In components, replace placeholder gradients with `<Image>` components

See `docs/CUSTOMIZATION.md` for the full guide.

---

## Deployment

Deploy to any platform that supports Next.js:

- **Vercel** (recommended) — zero-config deployment
- **Netlify** — with Next.js adapter
- **Railway** — one-click deploy
- **Self-hosted** — `npm run build && npm start`

See `docs/DEPLOYMENT.md` for step-by-step instructions.

---

## SEO

Built-in SEO features:

- Meta tags (title, description, keywords)
- Open Graph tags for social sharing
- Twitter Card meta
- JSON-LD structured data (Restaurant schema)
- Auto-generated sitemap.xml
- Robots.txt
- Semantic HTML

---

## License

This template is licensed for use in personal and commercial projects. You may not redistribute or resell the template itself.

---

## Credits

Built by [Atlas UI](https://atlasui.com) — Premium Web Templates for Small Businesses.
