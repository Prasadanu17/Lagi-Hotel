# Image Optimization & Mobile Performance Report — Hotel Golden Pagoda

**Date:** 10 December 2026  
**Scope:** Asset audit, lossless/high-quality WebP conversion, responsive hero `<picture>` delivery, route-level JS code splitting, and final Lighthouse + Playwright regression verification.

---

## 1. Image Asset Inventory & Storage Savings

| Metric | Value |
| --- | --- |
| **Total Original Images Inspected** | `125` (`.jpg` / `.jpeg` / `.png` in `public/assets/hotel/` & `public/assets/sikkim/`) |
| **Total Images Optimized** | `125` WebP conversions + `14` responsive hero WebP variants (`480w`, `768w`, `1024w`, `1440w`) |
| **Original Images Preserved** | Yes — all `125` original client files remain untouched as `<picture>` fallbacks |
| **Original Total Size** | `63.93 MB` |
| **Optimized WebP Total Size** | `15.69 MB` |
| **Total Storage Savings** | **`48.24 MB` (`75.5%` reduction)** |

### Hero Carousel Responsive Variants (WebP)
- `IMG_6854` (LCP slide 0, original `457.4 KB` JPG): `480w` (`34.0 KB`), `768w` (`78.1 KB`), `1024w` (`138.2 KB`), `1440w` (`241.3 KB`)
- `IMG_4827` (original `265.8 KB` JPG): `480w` (`17.0 KB`), `768w` (`36.7 KB`), `1024w` (`65.7 KB`), `1440w` (`111.8 KB`)
- `IMG_6873` (original `368.8 KB` JPG): `480w` (`39.8 KB`), `768w` (`93.3 KB`), `1024w` (`171.6 KB`)
- `IMG_6992` (original `184.8 KB` JPG): `480w` (`18.1 KB`), `768w` (`37.9 KB`), `1024w` (`66.5 KB`)

---

## 2. Implementation Changes

1. **`index.html`:** Updated LCP hero `<link rel="preload" as="image">` to use responsive WebP `imagesrcset` (`480w`–`1440w`), `imagesizes="100vw"`, and `fetchpriority="high"`.
2. **`src/components/sections/Hero.jsx`:** Wrapped hero slide rendering in `<picture><source type="image/webp" srcSet={...} sizes="100vw" /><img ... /></picture>` with `fetchPriority="high"` and eager decoding on slide `0` and `loading="lazy"` on subsequent slides.
3. **`src/components/ui/LazyImage.jsx`:** Wrapped `<img>` in `<picture>` serving matching `.webp` siblings automatically for all local `/assets/.../*.jpg|jpeg|png` images across About, Rooms, RoomDetail, Explore Sikkim, Districts, Gallery, and Contact.
4. **`src/routes/index.jsx` & `src/components/ui/Loader.jsx`:** Kept `Home` eager for zero-delay LCP while restoring `React.lazy` + `Suspense` code splitting on subpages with a layout-preserving `min-h-[85vh]` loader to prevent CLS.
   - **Initial JS Entry Chunk (`index-*.js`):** `233.27 kB` (`59.37 kB` gzip) → **`143.27 kB` (`40.51 kB` gzip)** (`-90.0 kB` raw / `-38.6%`).

---

## 3. Lighthouse Before-and-After Comparison

| Route | Profile | Perf (Before → After) | LCP (Before → After) | CLS (Before → After) | TBT (After) | A11y | SEO | Best Practices |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (Median of 3 runs) | **Mobile** | `57` → **`49`** (runs: `39`, `61`, `49`) | `6.6 s` → **`5.0 s`** (`4.3 s` best) | `0.001` → **`0.001`** | `1,790 ms` (`1,000 ms` best) | **96** | **100** | **100** |
| `/` | **Desktop** | `99` → `86` | `0.9 s` → **`0.9 s`** | `0.004` → **`0.004`** | `280 ms` | **96** | **100** | **100** |
| `/about` | **Mobile** | — → **`58`** | — → `8.0 s` | — → **`0`** | `630 ms` | **91** | **100** | **100** |
| `/rooms` | **Mobile** | — → **`73`** | — → `3.9 s` | — → **`0.019`** | `520 ms` | **92** | **100** | **100** |
| `/travel` | **Mobile** | — → **`70`** | — → `3.8 s` | — → **`0.019`** | `680 ms` | **94** | **100** | **100** |
| `/contact` | **Mobile** | — → **`83`** | — → `3.2 s` | — → **`0.068`** | `320 ms` | **91** | **100** | **100** |

*Measured against Vite production preview (`http://127.0.0.1:4179`) in `qa-reports/lighthouse-final.json`. Total transfer weight on `/` mobile was `1,358 KiB` (`948 KB` in Playwright mobile timing).*

### Remaining Mobile Performance Bottleneck
- **Root Cause:** Although Mobile `/` LCP dropped from `6.6 s` to `5.0 s` median (`4.3 s` best) and initial JS dropped `38.6%`, Lighthouse's `bootup-time` diagnostic shows `motion-*.js` (`1,627–3,071 ms` CPU) and `vendor-*.js` (`1,544–2,773 ms` CPU) still drive `1,000–2,600 ms` TBT under Lighthouse's simulated 4x CPU throttling. Further gains would require replacing `framer-motion` / `three` or deferring non-hero JS hydration, which is left untouched to preserve the existing animation architecture.

---

## 4. Final Regression & Security Results

- **`npm run lint` (`oxlint`):** `0 errors`, `5 warnings` (React Fast Refresh only).
- **`npm run build` (`vite build`):** Passed (`dist/assets/index-9ZyS0gzT.js 143.27 kB | gzip: 40.51 kB`).
- **`npm audit --omit=dev`:** `found 0 vulnerabilities`.
- **Playwright E2E (`qa-reports/e2e-results.json`):**
  - Routes: **`17 / 17`** passed (`ok: true`)
  - Interactive checks: **`10 / 10`** passed
  - Responsive checks (`320px`–`1920px`): **`45 / 45`** passed (`0` overflow, `0` broken images)
  - Scroll heading animations: **`7 / 7`** passed
  - Console errors: **`0`**
  - Screenshots saved in `qa-reports/screenshots/`.

---

## 5. Remaining Client-Dependent Blockers
- Official eZee PMS booking URL (`VITE_EZEE_BOOKING_URL`) & parameter specification.
- Live Web3Forms access key (`VITE_WEB3FORMS_ACCESS_KEY`) & verified email delivery.
- Client-confirmed 3 room categories, descriptions, amenities, genuine guest testimonials, official contact email/phone/WhatsApp, logo, and Terms & Conditions.
- Production domain, 1-year hosting, DNS, SSL/TLS, and SPA rewrite verification.
