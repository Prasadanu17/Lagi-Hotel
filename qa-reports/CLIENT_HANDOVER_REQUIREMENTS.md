# Client Handover Requirements — Hotel Golden Pagoda

**Project:** Hotel Website Design & Custom Build (`HGP Website Design — 18 Nov 2026`)  
**Prepared By:** SH1ELD Tech Infosec Solutions  
**Date:** 10 December 2026

All development-side architecture, responsive layouts, theme styling, image optimization, and QA verification are complete. The items below require official client inputs or authorization before production launch.

---

## A. Mandatory SOW Client Inputs

| # | Requirement | Current State in Codebase | Target File(s) | Action Required from Client |
| --- | --- | --- | --- | --- |
| 1 | **Official Hotel Logo & Favicon** | Placeholder geometric SVG (`public/favicon.svg`) and text wordmark | `public/favicon.svg`, `Navbar.jsx`, `Footer.jsx` | Supply high-resolution SVG/PNG logo & brand mark |
| 2 | **Official Tagline & Hotel Introduction** | Draft M.G. Marg hospitality copy (`AboutHighlightsSection.jsx`, `About.jsx` still has one legacy `"coastline"` phrase in Values) | `src/config/siteConfig.js`, `src/pages/About.jsx`, `src/components/sections/AboutHighlightsSection.jsx` | Confirm official tagline and hotel bio text |
| 3 | **Three Official Room Categories** | Legacy sample names/descriptions (`Deluxe Coastal Room`, `Ocean View Sanctuary`, `Heritage Luxury Suite`, plus legacy `Villa` references) | `src/data/rooms.js`, `src/pages/Home.jsx`, `src/pages/About.jsx` | Supply exact 3 room category names, descriptions, and facilities |
| 4 | **Official Room, Hotel & Dining Photographs** | Local `/assets/hotel/` photos converted to WebP; dining/room gallery mapping needs client sign-off | `public/assets/hotel/`, `src/data/rooms.js` | Confirm photo-to-room mapping and supply any missing dining/interior photos |
| 5 | **Genuine Guest Testimonials** | Placeholder reviews in `src/data/reviews.js` (some reference coastal/catamaran stays) | `src/data/reviews.js` | Supply verified guest reviews (name, origin, stay type, quote) |
| 6 | **Confirmed Hotel Amenities List** | Implemented Room Service, All-Day Dining, Rooftop Restaurant & Bar, Free Wi-Fi, Parking, Security | `src/components/sections/PremiumAmenitiesSection.jsx` | Confirm final official amenity list |
| 7 | **Official Phone, WhatsApp & Email** | Currently uses agency/placeholder contact details (`ceo@sh1eldtech.com`, sample phone) | `src/constants/site.js`, `src/config/siteConfig.js`, `index.html` | Provide hotel's official phone, WhatsApp number, and booking/concierge email |
| 8 | **Official eZee PMS Booking Engine URL** | `VITE_EZEE_BOOKING_URL` is empty; Book Now falls back to `/book-now` | `.env`, `src/utils/booking.js` | Provide live eZee PMS booking URL |
| 9 | **eZee Date Carry-Over Parameters** | `buildBookingUrl()` uses `checkIn`, `checkOut`, `guests` (`YYYY-MM-DD`) | `src/utils/booking.js` | Confirm exact eZee query parameter names & date format |
| 10 | **Contact Form Recipient & Web3Forms Key** | `VITE_WEB3FORMS_ACCESS_KEY` is placeholder | `.env`, `src/services/web3forms.js` | Provide Web3Forms key or authorize recipient email setup |
| 11 | **Privacy Policy & Terms and Conditions** | Draft Privacy Policy section exists on `/contact#privacy-policy`; Terms & Conditions not yet supplied | `src/pages/Contact.jsx`, `src/components/layout/Footer.jsx` | Supply client-approved Privacy Policy and Terms & Conditions |
| 12 | **Domain, Hosting & SSL Access** | Tested locally via Vite preview (`127.0.0.1`); no hosting config or domain credentials in repo | `DEPLOYMENT_GUIDE.md`, `public/sitemap.xml`, `index.html` | Provide domain/hosting access and authorize production deployment & SSL setup |

---

## B. Optional SOW Add-On (Requires Separate Approval)

| # | Optional Feature | Current State | Action Required |
| --- | --- | --- | --- |
| 13 | **Live Disaster, Weather & Road Conditions (`/live-conditions`)** | Implemented and **disabled by default** (`VITE_ENABLE_LIVE_CONDITIONS=false`); hidden from public navigation, footer, and `sitemap.xml` | Confirm whether client has approved this optional add-on; note that automated road-closure feeds require an official government/IMD feed if live telemetry beyond Open-Meteo weather is expected |
