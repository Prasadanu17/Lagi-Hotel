# Browser E2E Test Report — Hotel Golden Pagoda

**Test Runner:** `playwright-core` driving headless Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) against `vite preview` (`http://127.0.0.1:4173`)  
**Audit Date:** 10 December 2026  
**Raw Evidence:** `qa-reports/e2e-results.json` + screenshots in `qa-reports/screenshots/`

---

## 1. Route & Subpage Coverage (17 / 17 Passed)
All 17 tested routes rendered with `0` console errors: `/`, `/about`, `/rooms`, `/rooms/deluxe-coastal-room`, `/rooms/ocean-view-room`, `/rooms/heritage-suite`, `/rooms/invalid-room-slug` (404 UI verified), `/travel`, all 6 Sikkim districts (`/travel/gangtok`, `/travel/geyzng`, `/travel/mnagan`, `/travel/namchi`, `/travel/pakyong`, `/travel/soreng`), `/gallery`, `/contact`, and `/nonexistent-page` (404 UI verified).

## 2. Interactive & Integration Checks (10 / 10 Passed)
- **Optional `/live-conditions` hidden & direct URL blocked:** **PASS** (`count: 0` links in header/footer; direct URL redirected to `/`).
- **Hero Check-Out `<=` Check-In date validation:** **PASS** (Toast: `"Check-out date must be after check-in date."`).
- **Hero carousel Next slide control:** **PASS**.
- **Room card photo carousel control:** **PASS**.
- **FAQ accordion interaction:** **PASS**.
- **Explore Sikkim 8 category filters (`Spiritual`..`Town`):** **PASS** (`8/8`).
- **Contact email validation + mocked Web3Forms submit:** **PASS** (Native invalid email caught + mocked response handled).
- **Nested route refresh (`/rooms/deluxe-coastal-room`):** **PASS** (`Deluxe Coastal Room` rendered cleanly after reload).
- **Mobile hamburger menu open/close:** **PASS**.
- **Reduced-motion accessibility render:** **PASS**.
- **Real eZee PMS redirect & live Web3Forms email delivery:** **BLOCKED** (Pending client credentials).
