# Functional Test Report — Hotel Golden Pagoda

**Audit Date:** 10 December 2026  
**Static Checks Executed:** `npm run lint` (`oxlint`), `npm run build` (`vite build`)  
**Browser Automation:** Blocked (`chrome_devtools` MCP could not connect — `DevToolsActivePort` missing)

---

## Code-Level & Static Verification Results

| Area | Check | Result | Notes |
| --- | --- | --- | --- |
| **Routing (`src/routes/index.jsx`)** | All primary & nested routes (`/`, `/about`, `/rooms`, `/rooms/:slug`, `/travel`, `/travel/:slug`, `/gallery`, `/contact`, `/live-conditions`, `*`) | **PASS (Code)** | Fixed `RoomDetail.jsx` so invalid `/rooms/:slug` renders `<NotFound />` instead of falling back to `ROOMS[0]`. |
| **Hero Booking Bar (`src/components/sections/Hero.jsx`)** | Check-in/out date validation + `buildBookingUrl` | **PASS (Code)** | Fixed bug where `checkOut <= checkIn` was permitted; now enforces `checkIn >= today`, auto-advances `checkOut` when `checkIn` moves past it, and validates before redirect. |
| **eZee PMS Redirect (`src/utils/booking.js`)** | `VITE_EZEE_BOOKING_URL` parameter carry-over | **BLOCKED** | Code correctly appends `checkIn`, `eZ_chkin`, `checkOut`, `eZ_chkout`, `guests`, `roomType`, but `VITE_EZEE_BOOKING_URL` is unset. |
| **Room Showcase & Subpages (`Rooms.jsx`, `RoomCard.jsx`, `RoomDetail.jsx`)** | 3-category showcase, carousels, lightbox, virtual tour, Book Now modal | **PASS (Code)** | Carousel arrows are visible on mobile (`opacity-90 sm:opacity-0 sm:group-hover:opacity-100`). |
| **Explore Sikkim (`Travel.jsx`, `TravelDetail.jsx`, `travel.js`)** | 6 districts, 8 category filters, search, guidelines | **PASS (Code)** | Fixed `'Mnagan'` display typo to `'Mangan'`. All 6 district pages use local `/assets/sikkim/` photos. |
| **Contact Form (`Contact.jsx`, `web3forms.js`)** | Required fields, email/phone regex validation, Web3Forms submission | **PARTIAL** | Added client-side email & phone format validation in `Contact.jsx`. Live submission blocked because `VITE_WEB3FORMS_ACCESS_KEY` is not set. |
| **Footer Links (`Footer.jsx`)** | Internal & external navigation consistency | **PASS (Code)** | Replaced broken `/facilities`, `/dining`, `/offers`, `/faq` links with active routes (`/about`, `/rooms`, `/travel`, `/gallery`, `/live-conditions`, `/contact`). |
| **Lint & Build** | `npm run lint` & `npm run build` | **PASS** | Verified after all bug fixes (see command output). |
