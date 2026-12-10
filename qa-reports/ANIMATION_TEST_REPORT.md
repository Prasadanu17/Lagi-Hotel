# Scroll Animation Test Report — Hotel Golden Pagoda

**Audit Date:** 10 December 2026  
**Browser:** Headless Chrome via `playwright-core` (`1440×900`)

---

## Measured Scroll Transition Results (`/`)

- **Initial Below-Fold Headings (`opacity` at `scrollY = 0`):**
  - `Sikkim — A Land Beyond the Ordinary`: `0`
  - `Featured Suites & Villas`: `0`
  - `Why Stay With Us`: `0`
  - `Premium Amenities`: `0`
  - `Stories From Our Residents`: `0`
  - `Everything You Need to Know`: `0`
- **After Step-by-Step Scroll (`7 / 7` headings transitioned `0 → 1`):**
  - `Sikkim — A Land Beyond the Ordinary`: `1`
  - `Featured Suites & Villas`: `1`
  - `Why Stay With Us`: `1`
  - `Premium Amenities`: `1`
  - `Stories From Our Residents`: `1`
  - `Everything You Need to Know`: `1`
  - `Stories & Moments`: `1`
- **Reduced Motion:** `<MotionConfig reducedMotion="user">` wraps the router in `src/App.jsx`; `useLenis.js` and `useGsapReveal.js` check `prefers-reduced-motion: reduce`.
- **Screenshots Captured:** `qa-reports/screenshots/desktop-1440-home-mid.png`, `desktop-1440-gallery.png`.
