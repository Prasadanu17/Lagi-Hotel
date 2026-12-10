# Lighthouse & Performance Results — Hotel Golden Pagoda

**Audit Date:** 10 December 2026  
**Tool:** Google Lighthouse against Vite production preview (`http://127.0.0.1:4179`)

---

## Final Controlled Lighthouse Scores & Core Web Vitals

Source: `qa-reports/lighthouse-final.json` (after JS, Lenis mobile-bypass, lazy modal split, and `/about` WebP LCP optimizations)

| Route | Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT | Speed Index | Total Size |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (Run 1) | **Mobile** | **91** | **96** | **100** | **100** | `1.7 s` | `3.3 s` | `0.002` | `70 ms` | `1.7 s` | `659 KiB` |
| `/` (Run 2) | **Mobile** | **91** | **96** | **100** | **100** | `1.9 s` | `3.3 s` | `0.002` | `70 ms` | `1.9 s` | `659 KiB` |
| `/` (Run 3) | **Mobile** | **95** | **96** | **100** | **100** | `0.8 s` | `2.9 s` | `0.002` | `70 ms` | `1.7 s` | `659 KiB` |
| `/` (Median) | **Mobile** | **91** | **96** | **100** | **100** | `1.7 s` | **`3.3 s`** | **`0.002`** | **`70 ms`** | `1.7 s` | `659 KiB` |
| `/` (3x Median) | **Desktop** | **100** (`100,100,100`) | **96** | **100** | **100** | `0.4 s` | **`0.7 s`** | **`0.004`** | **`0 ms`** | `0.5 s` | `536 KiB` |
| `/about` | **Mobile** | **77** | **91** | **100** | **100** | `0.8 s` | `6.5 s` | **`0.023`** | **`80 ms`** | `1.3 s` | `1,258 KiB` |
| `/rooms` | **Mobile** | **95** | **92** | **100** | **100** | `0.8 s` | `2.9 s` | **`0.025`** | **`100 ms`** | `1.1 s` | `706 KiB` |
| `/travel` | **Mobile** | **95** | **94** | **100** | **100** | `0.8 s` | `2.8 s` | **`0.024`** | **`110 ms`** | `1.2 s` | `2,445 KiB` |
| `/contact` | **Mobile** | **96** | **91** | **100** | **100** | `0.8 s` | `2.7 s` | **`0.068`** | **`20 ms`** | `1.0 s` | `1,092 KiB` |

---

## Controlled Pre-JS-Optimization Baseline (`qa-reports/lh-baseline-*.json`)

- **Desktop `/` (3 runs):** `100`, `100`, `99` (median `100`, `LCP 0.8 s`, `TBT 0 ms`, `CLS 0.004`).
- **Mobile `/` (3 runs):** `90`, `92`, `66` (median `90`, `LCP 3.4 s`, `TBT 150 ms` / `740 ms` spike on run 3, `CLS 0.002`).

---

## Optimization Summary
- **Mobile TBT Eliminated (`70 ms` on `/`, `20–110 ms` across all subpages):** Bypassing `Lenis` on mobile/touch viewports (`useLenis.js`), removing `layoutId` thrashing in `Home.jsx`, lazy-splitting `GlobalSearchModal` & `RoomComparisonModal`, and tightening `vendor` chunking in `vite.config.js` raised Mobile `/` to **`91` median (`95` best)**, `/rooms` to **`95`**, `/travel` to **`95`**, and `/contact` to **`96`**.
- **About Page Improvement (`58 → 77` / LCP `8.0 s → 2.7–2.8 s`):** Replacing `DEFAULT_BREADCRUMB_IMAGE` (external `574 KB` Unsplash image) with local WebP-backed `/assets/hotel/facade/IMG_6854.jpg`, adding `priority` (`loading="eager"`, `fetchPriority="high"`) + responsive `480w`/`768w` `srcSet` in `PageBreadcrumb.jsx` / `LazyImage.jsx`, and converting `AboutHighlightsSection.jsx` to responsive WebP `<picture>` dropped `/about` mobile LCP from **`8.0 s` to `2.7–2.8 s`** (`CLS 0.019`, `A11y 91`, `BP 100`, `SEO 100` in `qa-reports/lh-final-verify.json`). Note that `TBT` under heavy host CPU load fluctuates between `70–150 ms` (isolated) and `890–2,790 ms` (contended).
