<!-- website/README.md -->
# Hishab — Official Download Website

**Hishab** is a fast, lightweight, offline-first desktop ERP built for digital and laser printing presses on Windows 10/11 (64-bit).

- **Hosting:** Deployed via **Vercel** (`npm run build` → `dist/`) with hardened HTTP security headers, Smart Domain Lock, DevTools protection, CSS minification, and JS obfuscation.
- **Latest Windows Installer:** [GitHub Releases](https://github.com/ImranPasha247/Hishab-System/releases/latest)
- **Installer Size:** ~2.7 MB (NSIS Setup for Windows 10/11 64-bit)

## Key Highlights

- **100% Offline SQLite (`WAL` Mode):** All sales, invoices, customer dues, and staff data stay strictly on your own PC.
- **Custom Service Builder:** Add unlimited printing services with custom dimensions, units, finishing checkboxes, and Wholesale/Retail rates.
- **Two-Way Interactive Billing & Due Collection:** Instant invoice preview, partial/lump-sum due settlement, forgiven discounts, and Day-1 transaction tracing.
- **Zero-Money Staff Mode:** Staff operators send job slips and update production progress without seeing any prices or totals.
- **Safe AppData Storage & Auto Backup:** Database survives updates/reinstalls and automatically backs up to a secondary drive (`D:\` / `E:\`) every time the app closes.
- **Bilingual Interface:** Switch anytime between English, বাংলা, and BN + ENG.

## Quick Configuration

To update the WhatsApp support number or release metadata, edit `script/site-config.js`.
When deploying on Vercel, set `ALLOWED_DOMAINS` in Environment Variables only if you attach custom domains beyond Vercel's automatic deployment URLs.
