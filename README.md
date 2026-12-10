# Hotel Golden Pagoda — Official Website

Custom-coded website for **Hotel Golden Pagoda** (M.G. Marg, Gangtok, Sikkim), built by **SH1ELD Tech Infosec Solutions** per SOW Reference `HGP Website Design (18 Nov 2026)`.

- **Architecture:** Custom Code (No CMS) — React 19, Vite 8, Tailwind CSS v4, Framer Motion, Lenis (desktop smooth scrolling), Lucide React, and `react-helmet-async`.
- **Brand Theme:** Warm Ivory / Soft Beige (`#FAF7F2`, `#F5EBDD`, `#E5D5C3`) paired with Deep Maroon (`#800020`, `#5C1025`) and Charcoal Brown (`#332B28`).

---

## Quick Start

Requires **Node.js 18+**.

```bash
npm install
npm run dev       # Start local Vite development server
npm run build     # Build production bundle into /dist
npm run preview   # Preview production build locally
npm run lint      # Run oxlint static analysis
```

---

## Environment Configuration

Copy `.env.example` to `.env` (or configure in your hosting provider) before building for production:

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_EZEE_BOOKING_URL` | **Mandatory (for Go-Live)** | `""` | Official eZee PMS booking engine URL for Book Now redirects & date carry-over (`checkIn`, `checkOut`, `guests`). Falls back to `/book-now` when unset. |
| `VITE_WEB3FORMS_ACCESS_KEY` | **Mandatory (for Go-Live)** | Placeholder | Web3Forms access key for `/contact` inquiry form delivery to the hotel's official email. |
| `VITE_ENABLE_LIVE_CONDITIONS` | **Optional Add-On** | `"false"` | Enables the optional `/live-conditions` weather & road advisory page in navigation/footer when `"true"`. Keep `"false"` unless approved by the client. |

---

## Project Structure

```text
├── index.html                  # Root HTML, Hotel JSON-LD schema, responsive hero preload
├── public/
│   ├── assets/                 # Compressed WebP + original hotel & Sikkim photos
│   ├── favicon.svg             # Placeholder favicon (replace with official logo)
│   ├── robots.txt              # Search engine crawl rules
│   └── sitemap.xml             # XML sitemap (update domain before launch)
├── src/
│   ├── animations/             # Framer Motion variants & viewport thresholds
│   ├── components/
│   │   ├── booking/            # Booking modal
│   │   ├── common/             # Search modal, floating actions, mobile bar, weather widget
│   │   ├── layout/             # Navbar, Footer, PageBreadcrumb, PageTransition
│   │   ├── rooms/              # RoomCard, ComparisonModal, RecommenderModal
│   │   ├── sections/           # Hero, AboutHighlightsSection, PremiumAmenitiesSection, StoriesMomentsSection
│   │   └── ui/                 # Button, LazyImage (<picture> WebP), Loader, SectionHeading
│   ├── config/                 # siteConfig.js (env & branding), pageBreadcrumbs.js
│   ├── constants/              # site.js (hotel contact/map), navLinks
│   ├── context/                # Wishlist, Compare, Search, RecentlyViewed providers
│   ├── data/                   # rooms.js, reviews.js, travel.js, faq.js, content.js
│   ├── hooks/                  # useLenis.js, useScrollToTop.js, usePageBreadcrumb.js
│   ├── layouts/                # RootLayout.jsx
│   ├── pages/                  # Home, About, Rooms, RoomDetail, Travel, TravelDetail, Gallery, Contact, LiveConditions, NotFound
│   ├── routes/                 # AppRouter with lazy-loaded subpages
│   ├── services/               # web3forms.js
│   ├── styles/                 # Tailwind v4 @theme tokens & base styles
│   └── utils/                  # booking.js (eZee URL builder)
└── qa-reports/                 # SOW compliance, E2E, Lighthouse, security & handover reports
```

---

## Known Pre-Launch Dependencies

See [CLIENT_HANDOVER_REQUIREMENTS.md](qa-reports/CLIENT_HANDOVER_REQUIREMENTS.md) and [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for pending client inputs (eZee URL, Web3Forms key, official room categories/copy/reviews, official contact details/logo, Terms & Conditions, and production domain/hosting/SSL).
