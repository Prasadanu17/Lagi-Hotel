# Bug Fix Report — Hotel Golden Pagoda

**Audit Date:** 10 December 2026

| Bug ID | Severity | File | Issue Found | Fix Applied | Verification |
| --- | --- | --- | --- | --- | --- |
| **BUG-01** | **HIGH** | `src/pages/RoomDetail.jsx` | Invalid `/rooms/:slug` URLs silently fell back to `ROOMS[0]` instead of 404 | Updated `RoomDetail.jsx` to render `<NotFound />` when slug is not found (after hooks) | `oxlint` 0 errors, `vite build` pass |
| **BUG-02** | **HIGH** | `src/components/sections/Hero.jsx` | Allowed `checkOut <= checkIn` and did not auto-advance `checkOut` when `checkIn` changed | Enforced `min={minCheckOut}` (`checkIn + 1 day`), auto-adjusted `checkOut`, and added `toast.error` validation on submit | Code verified + `vite build` pass |
| **BUG-03** | **MEDIUM** | `src/pages/Contact.jsx` | Missing client-side email & phone format validation before `submitToWeb3Forms` | Added required field, email regex, and phone regex validation with `toast.error` feedback | Code verified + `vite build` pass |
| **BUG-04** | **MEDIUM** | `src/components/layout/Footer.jsx` | Footer linked to legacy routes (`/facilities`, `/dining`, `/offers`, `/faq`) redirecting to missing home anchors | Replaced with live routes (`/`, `/about`, `/rooms`, `/travel`, `/gallery`, `/live-conditions`, `/contact`) | Code verified + `vite build` pass |
| **BUG-05** | **LOW** | `src/data/travel.js` | District name typo `'Mnagan'` instead of `'Mangan'` | Updated visible name & overview text to `'Mangan'` | Code verified + `vite build` pass |
