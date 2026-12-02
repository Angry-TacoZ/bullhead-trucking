# Bullhead Trucking LLC — Prototype Business Website

4-page Astro prototype website for **Bullhead Trucking LLC** (Carlisle, PA · USDOT #2310967 · MC-788952), built on a Clean Modern B2B Logistics layout with truck-door Western slab-serif headings.

## Live Preview

- **GitHub Pages:** https://angry-tacoz.github.io/bullhead-trucking/

## Pages (Base Path: `/bullhead-trucking/`)

- `/bullhead-trucking/` — Home
- `/bullhead-trucking/services/` — Services
- `/bullhead-trucking/about/` — About & Carrier Profile
- `/bullhead-trucking/contact/` — Contact & Dispatch Quote Prototype

## Local Development (Windows PowerShell)

Use `npm.cmd` if PowerShell execution policy restricts `npm.ps1`:

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1 --port 4321
```

Because `base: '/bullhead-trucking'` is configured in `astro.config.mjs`, open `http://127.0.0.1:4321/bullhead-trucking/` (or the port printed by Astro) when previewing locally.

## Production Build

```powershell
npm.cmd run build
```

## Data Source & Compliance Note

Carrier details are drawn from the FMCSA SAFER Company Snapshot for USDOT `2310967` (snapshot date `11/29/2026`). Because SAFER lists Operating Authority Status as `NOT AUTHORIZED` (which does not apply to private or intrastate operations) and flags MCS-150 data as outdated, shippers and brokers should confirm current authority and insurance directly with dispatch or on FMCSA SAFER/MOTUS.
