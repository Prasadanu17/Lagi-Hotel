# Live Government Data Integration Report — Hotel Golden Pagoda

**Date:** 10 December 2026  
**Scope:** Investigation of official IMD, NDMA Sachet, SSDMA, Sikkim Police, NHIDCL, Sikkim Roads & Bridges, and Sikkim Tourism data sources; architecture feasibility; and Live Travel Updates dashboard implementation (`/live-conditions`).

---

## 1. Verified Official Sources & Endpoint Investigation

| Authority | Portal / Endpoint Tested | HTTP / Access Result | Format & Auth Requirements | Automated Browser Integration Status |
| --- | --- | --- | --- | --- |
| **India Meteorological Department (IMD)** | `https://api.imd.gov.in/public/index.php`<br>`https://mausam.imd.gov.in/gangtok/` | `200 OK` (HTML / Portal); `mausam.imd.gov.in` restricts CORS to `https://mausamstdby.imd.gov.in` | Official API Management Platform uses JSON endpoints with **API Key + JWT Bearer auth** and **mandatory static public server IP whitelisting** | **Blocked in Static SPA** (requires approved static-IP backend + IMD onboarding) |
| **NDMA Sachet (CAP Early Warning)** | `https://sachet.ndma.gov.in/cap_public_website/FetchAllAlertDetails`<br>`.../rss/rss_india.xml`<br>`.../rss/rss_sikkim.xml` | `HTTP/1.1 403 Forbidden` to unauthenticated CLI/browser requests | CAP v1.2 XML & state RSS feeds with ETag caching | **Blocked (`403 Forbidden`)** without authorized server-side polling/whitelisting |
| **SSDMA (Sikkim State Disaster Mgmt. Auth.)** | `https://ssdma.nic.in/` | HTML portal | No public REST/JSON/RSS API exposed; publishes PDF/HTML bulletins | **Direct Portal Link Only** (`1070` / `1077` helplines) |
| **Sikkim Police** | `https://police.sikkim.gov.in/` | HTML portal | No public REST/JSON/RSS API exposed; posts traffic & border notices on web/social | **Direct Portal Link Only** (`112` / `100` helplines) |
| **NHIDCL** | `https://www.nhidcl.com/` | HTML portal | No public JSON/RSS API for live highway closures | **Direct Portal Link Only** |
| **Sikkim Roads & Bridges Dept.** | `https://sikkim-roadsandbridges.gov.in/` | Connection timed out / no public JSON API | Publishes district road sitreps on web portal | **Direct Portal Link Only** |
| **Sikkim Tourism** | `https://sikkimtourism.gov.in/` | HTML portal | Official ILP/PAP permit guidance; no live JSON API | **Direct Portal Link Only** |
| **Open-Meteo (Supplementary WMO Model)** | `https://api.open-meteo.com/v1/forecast` | **`HTTP/1.1 200 OK`** (CORS-enabled JSON) | Current temp, humidity, precipitation (`mm`), wind, 3-day daily forecast (`Asia/Kolkata` IST) | **Active (Preview Only)** — free tier is **non-commercial only** |

---

## 2. Commercial Usage & Backend Architecture Proposal

### Open-Meteo Commercial Licensing Requirement
- Open-Meteo's free tier (`api.open-meteo.com`) is strictly **non-commercial**. For a commercial hotel website in production, the client must either:
  1. Purchase an Open-Meteo commercial plan (~**\$29/month** Standard plan for up to 1M calls/month on `customer-api.open-meteo.com`), **OR**
  2. Complete IMD API onboarding (`api.imd.gov.in`) so Open-Meteo can be retired in favor of IMD.

### Proposed Lightweight Server-Side Proxy (Requires Client Hosting Approval)
Because the current website is a static React SPA (no backend server) and IMD requires static IP whitelisting while NDMA Sachet returns `403` to direct browser requests, full automated government telemetry requires adding a lightweight backend/serverless proxy:
- **Components:** Node.js / Serverless Edge API with a **static egress IP** (e.g., small VPS or cloud NAT gateway).
- **Security & Reliability Controls:**
  - Server-side `fetch` with `5–8 s` request timeouts, response schema validation, and `5–15 min` in-memory/Redis caching (`If-None-Match` ETag support for Sachet CAP XML).
  - Rate limiting per client IP, no exposed IMD/Open-Meteo secrets in frontend bundles, and fallback stale-data flags if upstream portals fail.
- **Additional Cost / Maintenance:** Introduces monthly hosting for a static-IP backend/VPS plus ongoing maintenance for IMD credential renewal and portal format changes. **Not deployed or provisioned without client approval.**

---

## 3. What Was Implemented in `/live-conditions`

- **6 Sikkim Districts (`Gangtok`, `Pakyong`, `Mangan`, `Namchi`, `Gyalshing`, `Soreng`):** Live temperature, humidity, rainfall (`mm`), wind speed, weather icons, 3-day outlook, and IST observation timestamps (`observedAt`), plus district filter pills and Refresh button.
- **Strict Source & Data Transparency:**
  - Open-Meteo is explicitly labelled as **Supplementary Feed: Open-Meteo (WMO Model — Non-Commercial Preview; IMD API pending IP whitelist)** — never labelled as IMD data.
  - Shows IST `Last updated` timestamp, `Live Weather Feed Active` / `Fetching Live Feed…` / `Weather Feed Unavailable` badges, stale-data warning (`> 30` mins), and clean error/retry UI with **zero** fabricated fallback temperatures.
- **Disaster Alerts & Road Conditions:**
  - Explains automated feed availability (`api.imd.gov.in` static IP requirement, `sachet.ndma.gov.in` `HTTP 403`) and links directly to IMD Gangtok, NDMA Sachet, SSDMA, NHIDCL, Sikkim Police, and Sikkim Tourism.
  - Every road corridor (`NH-10`, `Tsomgo/Nathula`, `North Sikkim`, `West & South`) displays **`Live road status unavailable — verify official advisory`** (never marked open or safe without verified data).
  - Displays verified emergency helplines (`112`, `100`, `1070`, `1077`, `108`) and mountain safety advisories.

---

## 4. Verification Results & Optional SOW Status

- **`npm run lint` (`oxlint`):** `0` errors, `5` non-blocking warnings.
- **`npm run build` (`vite build`):** Passed.
- **Playwright Live Demo Verification (`qa-reports/live-demo-verify.json`):** `11/11` checks passed (`0` console errors, district filtering, API error handling, mobile `375px` zero overflow, Explore Sikkim dropdown links).
- **Optional SOW Status (`SOW-24`):** **PARTIAL / CLIENT-INFRASTRUCTURE BLOCKED** — Genuine Open-Meteo meteorological readings + 3-day forecasts are live for preview, and all official government portals & helplines are linked, **but automated IMD / NDMA Sachet / road-closure telemetry cannot be claimed complete until a static-IP backend and official IMD API credentials (or commercial weather license) are approved and provisioned.**
