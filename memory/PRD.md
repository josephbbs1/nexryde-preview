# NEXRYDE Marketing Website — PRD

## Original Problem Statement
Build a professional, highly standard marketing website for NEXRYDE — Nigeria's driver-first ride hailing app.
The site should be strictly English, mobile-optimized, dark navy + neon green theme matching brand screenshots.
App is **now live on Google Play Store** (Feb 2026) at `com.nexryde.app`. iOS App Store still coming soon. No pricing page.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Framer Motion + React Router
- **Backend**: FastAPI + MongoDB (pymongo)
- **Design**: Dark navy #0a0e1a, neon green #4ade80, blue #3b82f6 — Electric & Neon archetype
- **Fonts**: Unbounded (headings) + Chivo (body) from Google Fonts

## Play Store Launch Update (Feb 2026)
- `/app/frontend/src/config/appLinks.js` — single source of truth for `PLAY_STORE_URL`, `APP_STORE_URL`, `PLAY_STORE_QR`
- **HomePage**: Hero & bottom CTA replaced "Coming Soon / Join Waitlist" with external `<a>` → "Download on Play Store"
- **DownloadPage**: Fully rewritten — "Now Live on Google Play" badge, dual Play Store (live) + App Store (coming soon) store buttons, live-scannable QR code, 3-step install guide. Waitlist form removed.
- **Navbar**: "Get the App" CTA (desktop + mobile) now points directly to Play Store
- **Footer**: Play Store badge updated ("Get it on Google Play" + LIVE tag), new App Store "coming soon" card added

## What's Been Implemented (v1.0 — Feb 2026)

### Icon & SEO Update (Feb 2026)
- Favicon: nexryde icon.jpeg (N logo with green/blue glow) used as browser tab icon and Apple touch icon
- Page title updated: "NEXRYDE — Ride Smart. Ride Safe."
- Full SEO meta tags added: description, keywords, Open Graph (Facebook/WhatsApp), Twitter Card
- Navbar updated: N icon + NEXRYDE wordmark (icon always visible, wordmark hidden on very small screens)
- Footer updated: N icon + NEXRYDE wordmark side by side

### Pages
- `/` — Homepage: Hero, Stats strip, Riders features, App screenshots marquee, Drivers section, City coverage, Download CTA
- `/about` — About Us: Story, Values, Mission/Vision, Developer info
- `/how-it-works` — How It Works: Tab switcher (Riders / Drivers), 6-step timeline each
- `/safety` — Safety: 8 safety features, SOS highlight, Commitment list
- `/download` — Download: Waitlist form (POST /api/waitlist), App screenshots grid, Coming Soon Play Store
- `/contact` — Contact: Full form (POST /api/contact), Contact info, Legal links

### Components
- `Navbar.js` — Sticky, backdrop blur, mobile hamburger, active link indicator
- `Footer.js` — Logo, nav links, contact info, legal links (Privacy, Terms, Support)
- `UIHelpers.js` — ParticleBackground, RevealSection, SectionLabel, NexRydeLogo

### Backend Endpoints
- `GET /api/` — Health check
- `POST /api/contact` — Contact form submission → MongoDB
- `POST /api/waitlist` — Email waitlist → MongoDB

### Brand Assets Used
- Logo: CDN URL (NEXRYDE.png)
- App Screenshots: 5 CDN screenshots (nex.jpg – nex5.jpg)
- Privacy Policy: https://nexryde-backend-993913300770.us-central1.run.app/privacy-policy
- Terms of Service: https://nexryde-backend-993913300770.us-central1.run.app/terms-of-service
- Support: https://nexryde-backend-993913300770.us-central1.run.app/support-page
- Contact: admoblordgroup@gmail.com | +234 810 889 9392

## User Personas
1. **Nigerian Riders** — Age 18-45, urban, Lagos/Abuja/PH, want safe affordable rides
2. **Nigerian Drivers** — Want to earn more without per-trip commission deductions

## Core Requirements (Static)
- Dark navy + neon green brand identity
- English only
- Mobile responsive
- No pricing page
- "Coming Soon" Play Store CTA (upgrade to live link when app launches)
- Professional and visually stunning

## Prioritized Backlog

### P0 (Done)
- [x] Full 6-page marketing website
- [x] Contact form + waitlist backend
- [x] App screenshots showcase
- [x] Mobile-responsive navbar

### P1 (Next)
- [ ] Live Play Store link (when app launches) — update href in Navbar, Footer, DownloadPage, HomePage
- [ ] Replace stock images with actual Nigerian driver photos
- [ ] Add social media links (Facebook, Twitter, Instagram)
- [ ] Add blog/news section
- [ ] SEO meta tags (title, description, OG tags)

### P2 (Future)
- [ ] Switch to async MongoDB (motor) for production performance
- [ ] Admin dashboard to view contact/waitlist submissions
- [ ] Email notification when contact form submitted (Resend/SendGrid)
- [ ] Cookie consent banner (GDPR compliance)
- [ ] Multi-city expansion announcement section
- [ ] App deep-link integration when Play Store is live
