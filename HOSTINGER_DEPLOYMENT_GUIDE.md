# Hostinger Deployment Guide — Arvaana Ventures Website

Target: **Hostinger Business Web Hosting with the built-in Node.js environment** (Node 20+, npm, PM2, SSL, custom domains). This is a standard Next.js production deployment — **no static export**, Next Image optimization stays enabled.

---

## 1. Folder structure to upload

Upload the project folder with exactly this content:

```
arvaana-website/
├── public/                  # all assets: images, logos, downloads, icons, og.jpg
├── src/                     # all application code
├── next.config.ts
├── package.json
├── package-lock.json        # required — the server install uses `npm ci`
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── next-env.d.ts
├── README.md / DEPLOYMENT.md / CHANGELOG.md / HOSTINGER_DEPLOYMENT_GUIDE.md
```

## 2. Files that must NOT be uploaded

- `node_modules/` — installed on the server by `npm ci`
- `.next/` — generated on the server by `npm run build`
- `.claude/`, `.git/` (unless deploying via git), OS junk (`.DS_Store`)

## 3. Hostinger Node.js settings

In hPanel → **Website → Node.js** (or the VPS equivalent):

| Setting | Value |
|---|---|
| Node version | **20 LTS or 22 LTS** (minimum 20.9 — enforced by `engines` in package.json) |
| Application root | `arvaana-website` (the folder containing package.json) |
| Build command | `npm ci && npm run build` |
| Start command | `npm start` |
| Startup file | *If a JS entry file is required by the panel, use* `node_modules/next/dist/bin/next` *with argument* `start`; otherwise prefer the npm start command |
| Environment variables | **None required.** Optional: `NODE_ENV=production` (set automatically by `next start`), `PORT=<panel-assigned>` |
| Port | `next start` binds the panel-assigned `PORT` env var automatically; default is 3000 |

## 4. First deployment from scratch

1. Upload the project (File Manager, SFTP, or git clone) to the application root — **without** `node_modules` and `.next`.
2. In the Node.js panel / SSH terminal:
   ```bash
   cd arvaana-website
   npm ci
   npm run build
   ```
   Expected output ends with the route table and `✓ Generating static pages (17/17)`.
3. Start the app: `npm start` via the panel, or with PM2 over SSH:
   ```bash
   pm2 start npm --name arvaana -- start
   pm2 save
   pm2 startup       # follow the printed command once, so the app survives reboots
   ```
4. Attach the domain (section 10) and SSL (section 9).
5. Run the post-launch checklist (section 11).

## 5. Updating after future code changes

```bash
cd arvaana-website
git pull                    # or upload the changed files
npm ci                      # ONLY needed if package.json/package-lock.json changed
npm run build               # always
pm2 restart arvaana         # or restart from the hPanel Node.js panel
```

Content-only edits (data in `src/lib/`, assets in `public/`) still require `npm run build` + restart, because pages are prerendered at build time.

## 6. Recovery if a deployment fails

1. **Build fails:** the previous `.next` build keeps serving as long as you don't restart. Fix the error locally (`npm run build` must pass on your machine), re-upload, rebuild. Never restart after a failed build.
2. **App won't start:** check `pm2 logs arvaana --lines 50`. Usual causes: Node < 20.9 (`node -v`), missing `npm ci`, or a port conflict (`pm2 delete arvaana` then start again).
3. **Full reset:**
   ```bash
   pm2 delete arvaana
   rm -rf node_modules .next
   npm ci && npm run build
   pm2 start npm --name arvaana -- start && pm2 save
   ```
4. **Rollback:** keep the previous working copy (or git tag `v1.0.0`); redeploy it with the same steps.

## 7. Restart procedure

```bash
pm2 restart arvaana        # graceful restart
pm2 status                 # verify "online"
pm2 logs arvaana --lines 20
```
From hPanel: Node.js panel → Restart application.

## 8. Cache clearing

- **Server:** a rebuild replaces all page HTML. Hashed assets under `/_next/static/` are immutable — no clearing needed, new builds get new hashes.
- **Optimized images** are cached in `.next/cache/images` (TTL from the optimizer). After replacing an image file *with the same filename*, run a fresh `npm run build` or delete `.next/cache/images`, then restart.
- **Hostinger/CDN cache:** hPanel → Cache Manager → Purge all after each deployment. If Cloudflare fronts the domain, purge there as well.
- **Browser check:** hard refresh (Ctrl/Cmd+Shift+R) before investigating "stale content" reports.

## 9. SSL verification

1. hPanel → SSL → install the free Let's Encrypt certificate for `arvaanaventures.com` and `www.arvaanaventures.com`; enable **Force HTTPS**.
2. Verify: `https://www.arvaanaventures.com` shows the padlock; `curl -I http://www.arvaanaventures.com` returns a `301`/`308` to https; no mixed-content warnings in the browser console (the site references no external resources, so none are expected).

## 10. DNS verification

1. hPanel → Domains: point `arvaanaventures.com` at the hosting (A record for apex, CNAME or A for `www`).
2. Verify propagation: `dig +short arvaanaventures.com` and `dig +short www.arvaanaventures.com` return Hostinger's IP.
3. Decide the canonical host — the site's metadata uses **`https://www.arvaanaventures.com`** — and redirect the apex to `www` (hPanel redirect rule) so only one host serves content.

## 11. Post-launch checklist

- [ ] All routes load over HTTPS: `/`, `/about`, `/brands`, `/brands/fitbasics`, `/brands/ym-foods`, `/brands/planbee`, `/products`, `/downloads`, `/contact`
- [ ] A wrong URL shows the branded 404
- [ ] All three PDFs download from `/downloads`
- [ ] `robots.txt`, `sitemap.xml`, `manifest.webmanifest` resolve on the live domain
- [ ] Favicon appears in the browser tab; social preview renders (test the URL in a link-preview debugger)
- [ ] Smooth scrolling and animations work on desktop; native scroll on mobile; reduced-motion respected
- [ ] Submit `sitemap.xml` in Google Search Console; validate structured data with the Rich Results test
- [ ] Run Lighthouse against the live origin
- [ ] Set up uptime monitoring, and confirm `pm2 save`/startup hook so the app survives server reboots
