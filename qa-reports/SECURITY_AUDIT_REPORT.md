# Security Audit Report — Hotel Golden Pagoda

**Audit Date:** 10 December 2026

---

## Dependency Vulnerability Scan (`npm audit --omit=dev`)

- **Initial Scan:** `3` advisories (`1` critical `cross-spawn`, `2` high `react-router` / `react-router-dom`).
- **Resolution Applied:** Ran `npm audit fix --omit=dev` (non-breaking patch update, followed by `npm install` to restore dev tooling).
- **Final Scan (`npm audit --omit=dev`):** **`found 0 vulnerabilities`** across production dependencies.

## Application Security Checks
- **Exposed Secrets / Keys:** **PASS** — Reads `VITE_WEB3FORMS_ACCESS_KEY` and `VITE_EZEE_BOOKING_URL` from env; no secrets committed.
- **Payment Scope:** **PASS** — No card/payment fields collected on-site; delegated to eZee PMS.
- **Form Validation & External Links:** **PASS** — Client-side email/phone validation added; external links use `rel="noreferrer"` / `rel="noopener noreferrer"`.
- **SSL/TLS & Hosting Headers:** **BLOCKED** — Pending live domain/hosting deployment.
