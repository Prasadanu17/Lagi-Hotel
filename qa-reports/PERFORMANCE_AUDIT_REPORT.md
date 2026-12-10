# Performance Audit Report — Hotel Golden Pagoda

**Audit Date:** 10 December 2026  
**Measurement Type:** Static Vite Bundle Analysis (Lighthouse browser run blocked — Chrome remote debugging unavailable)

---

## Bundle & Asset Observations

- **Route-Based Code Splitting:** Implemented in `src/routes/index.jsx` via `React.lazy()` and `<Suspense>` for all 11 route pages (`Home`, `About`, `Rooms`, `RoomDetail`, `Travel`, `TravelDetail`, `LiveConditions`, `Gallery`, `Contact`, `ExploreRinchenpong`, `NotFound`).
- **Component Lazy Loading:** `Home.jsx` lazy-loads `PremiumAmenitiesSection`, `WeatherDashboard`, `StoriesMomentsSection`, and modals.
- **Image Optimization:**
  - `LazyImage.jsx` enforces `loading="lazy"` and `decoding="async"` on below-the-fold images.
  - `Hero.jsx` loads slide 0 with `loading="eager"` and remaining slides with `loading="lazy"`.
  - Removing `AmbientScene` (Three.js) from `About.jsx` eliminated the ~888 kB `three` bundle from production output.
- **Lighthouse Scores (LCP, CLS, TBT, FCP):** **NOT TESTED** — Chrome DevTools MCP could not connect (`DevToolsActivePort` missing). No estimated scores are reported.
