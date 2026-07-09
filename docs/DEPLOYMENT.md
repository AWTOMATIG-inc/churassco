# Deployment Guide - Churrasco Restaurant Website

Instructions for building, compiling, and deploying the Churrasco Restaurant web application to staging and production environments.

---

## 🏗️ Production Compilations
Next.js processes optimization and generates static files at build time.

1. **Build command**:
   ```bash
   npm run build
   ```
2. **Action output**:
   - Compiles JS bundles, minifies stylesheets, and optimizes page payloads.
   - Prerenders sitemaps and pages into `.next/` and static HTML folders.
3. **Local validation**:
   Run the optimized build locally on port `3001` (as set in `package.json`):
   ```bash
   npm run start
   ```

---

## ☁️ Deployment Targets

### 1. Vercel (Recommended)
Vercel is the native hosting platform for Next.js applications and handles optimization automatically.
1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Connect your Git repository.
3. Keep default settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
4. Add Environment Variables:
   - `NEXT_PUBLIC_GTM_ID`: (Your Google Tag Manager Container ID)
5. Click **Deploy**. Vercel will configure CDN caches and build previews for every pull request automatically.

### 2. VPS Hosting (Node.js Server)
To deploy on a Virtual Private Server (Ubuntu/Debian) behind Nginx:
1. Clone the repository and install dependencies:
   ```bash
   npm ci --omit=dev
   ```
2. Build the application:
   ```bash
   npm run build
   ```
3. Use a process manager (like [PM2](https://pm2.keymetrics.io/)) to keep the Next.js start script running permanently:
   ```bash
   pm2 start npm --name "churrasco-website" -- run start
   ```
4. Set up an Nginx reverse proxy to forward traffic from port `80`/`443` to `http://localhost:3001`.
