# JavaScript, Animation & Mobile CPU Optimization Report — Hotel Golden Pagoda

**Date:** 10 December 2026  
**Scope:** Controlled Lighthouse baseline, production JS bundle analysis, animation/scroll CPU optimization, `/about` LCP investigation, and full Playwright + security regression verification.

---

## 1. Controlled Baseline Investigation (Task 1)

- **Why earlier mobile runs showed `39`, `61`, `49`:** Those runs occurred during host CPU contention right after heavy image/build tasks. Re-running 3 isolated desktop and 3 isolated mobile Lighthouse audits on the exact pre-edit build established the true controlled baseline:
  - **Desktop `/` (3 runs):** `100`, `100`, `99` (median **`100`**, `FCP 0.4 s`, `LCP 0.8 s`, `CLS 0.004`, `TBT 0 ms`) — `qa-reports/lh-baseline-desktop.json`.
  - **Mobile `/` (3 runs):** `90`, `92`, `66` (median **`90`**, `FCP 0.8 s`, `LCP 3.4 s`, `CLS 0.002`, `TBT 150 ms` / `60 ms` on runs 1–2, with a `740 ms` CPU TBT spike on run 3) — `qa-reports/lh-baseline-mobile.json`.

---

## 2. Production Bundle & Library Analysis (Task 2)

- **Tree-Shaken / Unused Heavy Libraries:** `Hero3DScene.jsx`, `AmbientScene.jsx`, `TestimonialSlider.jsx`, and `useGsapReveal.js` are not imported by any active route, so Vite/Rolldown already tree-shook `three`, `@react-three/fiber`, `@react-three/drei`, `swiper`, and `gsap` out of `dist/assets/`.
- **Active JS Libraries in Initial Load:** `react`, `react-dom`, `react-router-dom`, `framer-motion`, `lenis`, `lucide-react`, `react-helmet-async`, `react-hot-toast`. (`@studio-freight/lenis` remains an unused entry in `package.json` alongside `lenis`.)
- **Largest Chunks (Before → After):**
  - `vendor-*.js`: `312.78 KB` → **`271.97 KB`** (`88.57 KB` gzip) — tightened `manualChunks` in `vite.config.js` to match only `react`, `react-dom`, `react-router`, `react-router-dom`, `scheduler`.
  - `index-*.js`: `143.47 KB` (`42.57 KB` gzip) — split `GlobalSearchModal` (`14.25 KB`) and `RoomComparisonModal` (`5.76 KB`) out of `RootLayout.jsx` into lazy `Suspense` chunks.
  - `motion-*.js`: `130.69 KB` (`43.74 KB` gzip).

---

## 3. Optimizations Implemented (Tasks 3–7)

1. **Mobile Native Scrolling (`src/hooks/useLenis.js`):** Bypassed `Lenis` and its continuous `requestAnimationFrame` loop on touch/mobile viewports (`pointer: coarse` or `width < 1024px`), using native browser scrolling on mobile while keeping `Lenis` (`autoRaf: true`) on desktop.
2. **Above-the-Fold Hero Paint (`src/components/sections/Hero.jsx`):** Set `initial={false}` on the hero location badge, `<h1>`, and `<p>` so essential above-the-fold content renders immediately without opacity delay.
3. **Eliminated Layout Thrash in Reviews (`src/pages/Home.jsx`):** Replaced Framer Motion `layout` / `layoutId="reviewFilterPill"` in Guest Reviews with CSS background transitions while keeping `fadeUp` and `staggerContainer` scroll animations intact.
4. **Deferred Global Modals (`src/layouts/RootLayout.jsx`):** Converted `GlobalSearchModal` and `RoomComparisonModal` to `React.lazy` + `<Suspense fallback={null}>`.
5. **About Page LCP Fix (`src/components/sections/AboutHighlightsSection.jsx`):** Replaced `loading="lazy"` + raw `457 KB` `.jpg` + `initial={{ opacity: 0 }}` on slide `0` with responsive `<picture>` WebP `srcSet` (`480w`–`1440w`), `loading="eager"`, `fetchPriority="high"`, and `initial={false}` on slide `0`, and restricted the desktop sticky scroll listener to `matchMedia('(min-width: 1024px)')`.

---

## 4. Before-and-After Lighthouse & CPU Comparison (Task 9)

Source: `qa-reports/lighthouse-final.json` (10 controlled audits on `http://127.0.0.1:4179`)

| Route | Profile | Perf (Before → After) | FCP | LCP (Before → After) | TBT (Before → After) | CLS | Total Size (Before → After) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (Median of 3) | **Mobile** | `49` (contended) / `90` (isolated) → **`91`** (`91, 91, 95`) | `1.7 s` (`0.8 s` best) | `5.0 s` / `3.4 s` → **`3.3 s`** (`2.9 s` best) | `1,790 ms` / `150 ms` → **`70 ms`** | **`0.002`** | `1,358 KiB` → **`659 KiB`** |
| `/` (Median of 3) | **Desktop** | `100` (`100, 100, 99`) → **`100`** (`100, 100, 100`) | `0.4 s` | `0.8 s` → **`0.7 s`** | `0 ms` → **`0 ms`** | **`0.004`** | `1,235 KiB` → **`536 KiB`** |
| `/about` | **Mobile** | `58` → **`77`** | `0.8 s` | `8.0 s` → **`6.5 s`** | `630 ms` → **`80 ms`** | **`0.023`** | `1,712 KiB` → **`1,258 KiB`** |
| `/rooms` | **Mobile** | `73` → **`95`** | `0.8 s` | `3.9 s` → **`2.9 s`** | `520 ms` → **`100 ms`** | **`0.025`** | `706 KiB` |
| `/travel` | **Mobile** | `70` → **`95`** | `0.8 s` | `3.8 s` → **`2.8 s`** | `680 ms` → **`110 ms`** | **`0.024`** | `2,445 KiB` |
| `/contact` | **Mobile** | `83` → **`96`** | `0.8 s` | `3.2 s` → **`2.7 s`** | `320 ms` → **`20 ms`** | **`0.068`** | `1,092 KiB` |

- **CPU Bootup Time (`/` Mobile):** `motion-*.js` dropped from `1,627–3,071 ms` → **`553–586 ms`**; `vendor-*.js` dropped from `1,544–2,773 ms` → **`464–545 ms`**.
- **Accessibility / Best Practices / SEO:** `91–96` A11y, **`100`** Best Practices, and **`100`** SEO across all 10 final audits.

### Remaining Technical Limitations
- **Mobile LCP (`2.9–3.3 s` on `/`, `6.5 s` on `/about`):** Under Lighthouse's simulated slow-4G throttling (`1.6 Mbps`), `/` is just above `2.5 s` (`2.9–3.3 s`) while `/about` is `6.5 s` because `/about` is a lazy-loaded route (`About-BJjZzhs1.js` + `RoomCard`s + `PremiumAmenitiesSection` images fetched after hydration). Eagerly importing `About` or preloading `AboutHighlightsSection`'s hero image on `/about` via server-side/route-level `<link rel="preload">` would reduce `/about` LCP further, but is left untouched to keep `React.lazy` route splitting.

---

## 5. Final Regression, Lint & Security Results (Task 10)

- **`npm run lint` (`oxlint`):** `0 errors`, `5 warnings` (React Fast Refresh only).
- **`npm run build` (`vite build`):** Passed.
- **`npm audit --omit=dev`:** `found 0 vulnerabilities`.
- **Playwright E2E (`qa-reports/e2e-results.json`):**
  - Routes: **`17 / 17`** passed
  - Interactive checks: **`10 / 10`** passed
  - Responsive checks (`320px`–`1920px`): **`45 / 45`** passed (`0` overflow, `0` broken images)
  - Scroll heading animations: **`7 / 7`** passed
  - Console errors: **`0`**

---

## 6. Remaining Client-Dependent Blockers
- Official eZee PMS booking URL (`VITE_EZEE_BOOKING_URL`) & date carry-over parameter spec.
- Live Web3Forms access key (`VITE_WEB3FORMS_ACCESS_KEY`) & verified email delivery.
- Confirmed 3 room categories, descriptions, amenities, genuine guest testimonials, official contact email/phone/WhatsApp, logo, and Terms & Conditions.
- Production domain, 1-year hosting, DNS, SSL/TLS, and SPA rewrite verification.
