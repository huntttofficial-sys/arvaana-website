# Deployment Guide — Hostinger

This site is a Next.js 16 application whose routes are **all statically prerendered**. It can be deployed on Hostinger in two ways:

- **Option A — Node.js application (recommended):** Hostinger VPS (or any plan with Node.js support). Keeps the Next image optimizer, so visitors receive AVIF/WebP at the right sizes.
- **Option B — Static export:** Hostinger shared/cloud hosting (`public_html`, no Node). Simplest hosting, but images are served unoptimised (a two-line config change, documented below).

**Minimum Node.js version: 20.9.0 (LTS).** The project enforces this via the `engines` field in `package.json`.

---

## Option A — Node.js application (VPS)

### 1. Install

```bash
# on the server (Ubuntu template shown)
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v   # must be ≥ 20.9

# get the code onto the server (git clone or SFTP upload of the project folder
# WITHOUT node_modules and .next)
cd arvaana-website
npm ci    # clean, lockfile-exact install
```

### 2. Build

```bash
npm run build
```

### 3. Start in production

```bash
npm start                      # serves on port 3000 by default
# or with an explicit port:
PORT=3000 npm start
```

Keep it alive with **PM2**:

```bash
sudo npm i -g pm2
pm2 start npm --name arvaana -- start
pm2 save && pm2 startup        # restart on reboot
```

### 4. Reverse proxy + domain

In hPanel, point the domain's **A record** at the VPS IP. On the server, proxy port 80/443 → 3000 with Nginx:

```nginx
server {
  listen 80;
  server_name arvaanaventures.com www.arvaanaventures.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

### 5. SSL

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d arvaanaventures.com -d www.arvaanaventures.com
```

Verify: `https://www.arvaanaventures.com` loads with a padlock, and `http://` redirects to `https://`.

### 6. Restart procedure (after every update)

```bash
cd arvaana-website
git pull            # or upload changed files
npm ci              # only if package.json changed
npm run build
pm2 restart arvaana
```

---

## Option B — Static export (shared hosting / public_html)

1. In `next.config.ts` add:

   ```ts
   const nextConfig: NextConfig = {
     output: "export",
     images: { unoptimized: true, formats: ["image/avif", "image/webp"] },
   };
   ```

2. Build locally: `npm run build` — the site is emitted to `out/`.
3. In hPanel → **File Manager** (or SFTP), upload the **contents** of `out/` into `public_html/`.
4. Domain + SSL: hPanel → Domains (point domain at the hosting), then hPanel → SSL → install the free certificate and enable **Force HTTPS**.
5. Updating the site = rebuild locally, re-upload `out/`.

Trade-off: images are served at their stored size (already web-optimised ≤ 2400px), without on-the-fly AVIF/WebP resizing.

---

## Environment variables

**None are required.** The site is fully static, has no API keys and no server secrets. The canonical URL is a constant in `src/lib/site.ts` (`site.url`) — change it there if the domain ever changes, then rebuild.

## Cache recommendations

- Next.js already serves hashed immutable assets (`/_next/static/...`) with long-lived cache headers (Option A).
- For Option B, in hPanel enable the built-in caching, and if using Cloudflare set: HTML `no-cache`, `/_next/static/*` and `/images/*` `max-age=31536000, immutable`.
- PDFs in `/downloads/` change rarely; `max-age=86400` is a good default.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `next: not found` on server | `npm ci` didn't run or Node < 20.9 — check `node -v` |
| Build fails with type errors | Run `npx tsc --noEmit` locally; deploy only after a clean local build |
| Port 3000 already in use | `pm2 delete arvaana` then start again, or set `PORT` |
| Images 404 in Option B | Ensure `images.unoptimized: true` was set before the export build |
| Site loads without styles | The `out/`/`.next` upload was partial — re-upload completely |
| Old content after deploy | Purge hosting/CDN cache; hard-refresh (Cmd+Shift+R) |

---

# Maintenance Guide

All content edits are **data edits** followed by `npm run build` and a redeploy. No page markup needs touching.

### Replacing logos
Drop the new file in `public/logos/` with the same filename (e.g. `fitbasics.png`) — done. If the filename or dimensions change, also update `logo` and `logoSize` (intrinsic pixel width/height) for that brand in `src/lib/brands.ts`.

### Replacing product images
Replace the file in `public/images/<category>/` keeping the same filename, or add a new file and update the `image` path for the item in `src/lib/products.ts` (grids) / `src/lib/brands.ts` (brand-page features). Keep images ≤ 2400px on the long edge, JPEG for photos, PNG only when transparency is needed.

### Updating downloadable PDFs
Replace the file in `public/downloads/` (same filename = zero code changes). For a new document, add an entry in `src/lib/downloads.ts` — give it `title`, `description`, `brand`, `format`, and a `file` path. Omit `file` to show an elegant disabled "coming soon" card.

### Adding a new brand
1. Add a logo to `public/logos/` and imagery to `public/images/`.
2. Append a new object to the `brands` array in `src/lib/brands.ts` (copy an existing one — slug, segment, logo + logoSize, summary, description, highlights, products, comparison).
3. That's it: the brand page (`/brands/<slug>`), navigation footer, brands index, sitemap and structured data are all generated from the array.

### Adding new products
Add items to the relevant group in `src/lib/products.ts` (name, tag, image, brand). To create a whole new category story on /products, add a group there and mirror the section pattern used by existing stories.

### Updating metadata / SEO
- Site-wide defaults (title template, description, OG/Twitter): `src/app/layout.tsx`.
- Per page: the `metadata` export at the top of each `src/app/**/page.tsx` (title, description, canonical, OG).
- Brand pages: generated in `generateMetadata` in `src/app/brands/[slug]/page.tsx` from brand data.

### Updating the sitemap
`src/app/sitemap.ts`. Static routes are listed once; brand URLs come from `brands.ts` automatically. Add new top-level pages to the `staticPages` array.

### Updating robots.txt
`src/app/robots.ts` — adjust rules there (e.g. disallow a path); the file is generated at build.

### Updating Open Graph images
Replace `public/og.jpg` (keep 1200×630). Brand pages use each brand's `image` from `brands.ts` automatically.

### Updating contact information
`src/lib/site.ts` — email, phones, address, founder. Contact page, footer, and Organization structured data all read from here.

### Updating social links
No social profiles are published yet (none exist in the corporate profile). When ready: add them to `src/lib/site.ts` (e.g. `socials: [...]`), render them in `src/components/Footer.tsx`, and add a `sameAs: [...]` array to `organizationSchema` in `src/lib/schema.ts` for SEO.
