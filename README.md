# Lagi Hotel — Luxury Hotel Website

A premium, production-ready hotel website built with React, Vite, Tailwind CSS,
Framer Motion, GSAP, Lenis, Three.js (React Three Fiber), and Swiper.

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build (outputs to /dist)
npm run preview   # preview the production build locally
```

Requires Node.js 18+.

## Before Going Live

1. **Web3Forms key** — open `src/constants/site.js` and replace
   `web3formsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY'` with a real key from
   https://web3forms.com. The Contact and Book Now forms both use this.
2. **Imagery** — every photo currently points to a public Unsplash URL as a
   placeholder (see `src/data/*.js` and page files). Swap these for licensed,
   on-brand photography before launch.
3. **Google Map embed** — `SITE.mapEmbed` in `src/constants/site.js` is a
   placeholder embed URL. Replace with your property's real Google Maps
   embed link.
4. **Brand details** — update `SITE` in `src/constants/site.js` (phone,
   email, address, social links, hours) to match the real property.
5. **Favicon / OG image** — `public/favicon.svg` is a simple placeholder;
   swap for a real mark, and consider adding an `og:image` meta tag in
   `index.html`.

## Project Structure

```
src/
├── assets/          # static images (currently empty — using remote URLs)
├── components/
│   ├── ui/          # Button, SectionHeading, LazyImage, FormField, etc.
│   ├── layout/      # Navbar, Footer, RootLayout pieces, PageTransition
│   ├── sections/    # Hero, RoomCard, BookingForm, ContactForm, etc.
│   └── three/       # AmbientScene (React Three Fiber)
├── layouts/         # RootLayout (Navbar + Footer + Outlet)
├── pages/           # One file per route
├── hooks/           # useLenis, useGsapReveal, useScrollToTop
├── services/        # web3forms.js (API integration)
├── data/            # rooms.js, content.js (all copy + data lives here)
├── constants/       # site.js (brand info), nav links
├── animations/       # Framer Motion variant presets
├── utils/            # form validation helpers
├── routes/           # react-router-dom route config with lazy loading
└── styles/           # global Tailwind v4 theme + base styles
```

## Notes on Tech Choices

- **Tailwind v4** is configured via `@tailwindcss/vite` and a CSS-based
  `@theme` block in `src/styles/index.css` (no `tailwind.config.js` needed).
- **Routing** uses `react-router-dom` v7 with `createBrowserRouter` and
  lazy-loaded route components for code splitting.
- **Three.js** is isolated to a single decorative component on the About
  page and lazy-loaded with the route, so it never blocks the initial
  homepage load.
- **Lenis** smooth scrolling is initialized once in `RootLayout`.
- All forms include client-side validation, loading states, and toast
  notifications, and submit to Web3Forms — no backend required.
