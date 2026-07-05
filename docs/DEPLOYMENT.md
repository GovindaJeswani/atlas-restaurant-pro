# Deployment Guide

Deploy your Atlas Restaurant Pro website to production.

---

## Option 1: Vercel (Recommended)

The easiest way to deploy a Next.js app.

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

That's it. Vercel auto-detects Next.js and handles everything.

**Custom domain:**

- Go to Project Settings > Domains
- Add your domain (e.g., `lamaison.com`)
- Update DNS records as instructed

---

## Option 2: Netlify

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Build the project: `npm run build`
3. Deploy: `netlify deploy --prod`

Or connect your Git repo through the Netlify dashboard.

**Note:** Netlify requires the `@netlify/plugin-nextjs` plugin for full Next.js support.

---

## Option 3: Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" > "Deploy from GitHub"
3. Select your repo
4. Railway auto-detects Next.js

---

## Option 4: Self-Hosted (VPS/Docker)

### Standard Deployment

```bash
# On your server
git clone <your-repo>
cd atlas-restaurant-pro
npm install
npm run build
npm start
```

Use PM2 for process management:

```bash
npm install -g pm2
pm2 start npm --name "restaurant" -- start
pm2 save
```

### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t restaurant .
docker run -p 3000:3000 restaurant
```

---

## Environment Variables

No environment variables are required for the base template.

If you add a backend (e.g., for the reservation form), create a `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
SMTP_HOST=smtp.gmail.com
SMTP_USER=your@email.com
SMTP_PASS=your-app-password
```

---

## Post-Deployment Checklist

- [ ] Custom domain configured
- [ ] SSL certificate active (auto with Vercel/Netlify)
- [ ] Images replaced with real photos
- [ ] Restaurant info updated in `src/data/restaurant.ts`
- [ ] Google Maps embed URL updated
- [ ] SEO metadata updated in `src/app/layout.tsx`
- [ ] Structured data updated in `src/components/seo/structured-data.tsx`
- [ ] Sitemap URL updated in `src/app/sitemap.ts`
- [ ] Favicon replaced
- [ ] Open Graph image added
- [ ] Test on mobile devices
- [ ] Test dark/light mode
- [ ] Test reservation form
- [ ] Submit sitemap to Google Search Console
