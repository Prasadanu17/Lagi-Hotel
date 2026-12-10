# Deployment Guide — Hotel Golden Pagoda

**Architecture:** Static Single-Page Application (React 19 + Vite 8)  
**Build Output:** `dist/`

---

## 1. Prerequisites
- Node.js `18+` and `npm`
- Production domain & DNS access
- Hosting provider supporting SPA fallback routing and HTTPS/TLS (e.g., Vercel, Netlify, Cloudflare Pages, or Nginx)
- Client-supplied environment values (`VITE_EZEE_BOOKING_URL`, `VITE_WEB3FORMS_ACCESS_KEY`)

---

## 2. Environment Variables

Configure these in your CI/hosting dashboard (never commit `.env` with real keys):

- `VITE_EZEE_BOOKING_URL`: Official eZee PMS property booking URL. When set, all **Book Now** buttons redirect externally with `checkIn`, `checkOut`, and `guests` query parameters.
- `VITE_WEB3FORMS_ACCESS_KEY`: Live Web3Forms access key linked to the hotel's official inquiry email.
- `VITE_ENABLE_LIVE_CONDITIONS`: Set to `false` (default) unless the client approves the optional `/live-conditions` add-on.

---

## 3. Build & Verification Commands

```bash
npm ci
npm run lint              # Expect: 0 errors
npm audit --omit=dev      # Expect: 0 vulnerabilities
npm run build             # Outputs optimized static bundle to dist/
npm run preview           # Optional local verification of dist/
```

---

## 4. SPA Nested-Route Rewrite Rules (Required)

Because routes such as `/about`, `/rooms/deluxe-coastal-room`, `/travel/gangtok`, and `/contact` use client-side routing (`createBrowserRouter`), the host **must** rewrite unknown paths to `/index.html` with HTTP `200` so browser refreshes on nested URLs do not return a server `404`:

- **Vercel (`vercel.json`):**
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Netlify / Cloudflare Pages (`public/_redirects`):**
  ```text
  /*  /index.html  200
  ```
- **Nginx:**
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

---

## 5. Pre-Go-Live Domain & SEO Checklist

1. Update `<link rel="canonical">` and `Hotel` JSON-LD `url` in `index.html` to the production `https://` domain.
2. Update all `<loc>` URLs in `public/sitemap.xml` and the `Sitemap:` line in `public/robots.txt` to match the production domain.
3. Verify SSL/TLS certificate validity and HTTP → HTTPS forced redirect.
4. Test `/`, `/about`, `/rooms`, `/travel/gangtok`, `/contact`, and direct browser refresh on nested routes after deployment.
5. Verify a test eZee booking redirect (dates carried over) and a test Web3Forms inquiry delivery.

---

## 6. Known Technical Limitations

- **Cross-Browser Automation:** Playwright verification was executed in Chromium; Firefox and WebKit browser binaries were not installed in this environment.
- **Simulated Mobile LCP:** Under Lighthouse's simulated slow-4G throttling, `/` mobile LCP measures `2.9–3.3 s` and `/about` mobile LCP improved from `8.0 s` to `2.7–4.3 s` (depending on CPU run variance).
- **Optional Live Conditions:** Uses Open-Meteo for Gangtok weather and advisory road notes; official IMD/NDMA feeds are linked externally. Keep disabled (`VITE_ENABLE_LIVE_CONDITIONS=false`) unless approved.
