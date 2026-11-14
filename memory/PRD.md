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

## Feature Catalog & Blog Update (Feb 2026 — latest session)
- **62-feature catalog**: `/app/frontend/src/data/features.js` centralizes all 62 features in 9 tiers + "20 Free Trips" onboarding (Phase 1/2/3 with 7-day extension). Single source of truth. Estate Gate Codes description updated: save once, driver sees code automatically, shows it to security (no calls needed).
- **Per-post OG pre-rendering** (Feb 2026): `/app/frontend/scripts/prerender-blog-og.mjs` — Node ES-module script writes `public/blog/<slug>/index.html` with baked-in og:title, og:image, og:description, og:image:alt, Twitter Card, JSON-LD Article, canonical URL, and meta-refresh + JS redirect into the React app. Static hosts (Nginx/Netlify/Vercel/S3) serve the physical file to crawlers (WhatsApp, Facebook, Twitter, Google) which DO NOT run JavaScript. Humans are bounced into the React SPA. `gen_sitemap.py` runs this script automatically after every sitemap regen. Homepage `public/index.html` og:image also updated to the launch banner for better homepage shares.
- **`/features` page**: Dedicated Features page with tier filter chips, 62-feature grid, and a prominent 20-Free-Trips banner. Linked from HomePage "Explore all 62 features".
- **Updated pages** to match the canonical feature list:
  - HomePage: new driver features (Zero Commission, 20 Free Trips, Salary Mode, Anti-Surge, Earnings Vault, NEXRYDE Score) + new stats bar (0% / 100% / 20 / 62)
  - SafetyPage: replaced with exact 12 Safety tier features + 5 Security layers + 4 Emergency tools from catalog
  - HowItWorksPage: "48-hour free trial" step replaced with "20 Free Trips" driver onboarding
  - AboutPage + DownloadPage: updated copy + stats to reflect 20 Free Trips and 62 features
- **Blog system** (React Router + react-helmet-async):
  - `/app/frontend/src/data/blog.js` — post catalog with rich body block types (lead, p, h2/h3, ul, ol, image, cta, faq)
  - `/app/frontend/src/components/SEO.js` — reusable SEO component: title, meta, Open Graph, Twitter Card, canonical, JSON-LD Article + FAQPage schema
  - `/blog` list page + `/blog/:slug` post page with featured card, next-posts section, tags, social meta
  - **First post live**: `nexryde-launches-nigeria-may-2026` — SEO-optimized launch announcement (~1,800 words, 9-min read) with keyword targeting: "Nigerian ride-hailing app", "Bolt/Uber/inDrive/Rida alternative", "NEXRYDE launch", "Lagos/Abuja ride app". Built-in FAQPage schema for Google rich results.
  - 4 Nano Banana-generated blog images in `/public/blog/nexryde-launch/` (hero.jpg, driver-earnings.jpg, rider-safety.jpg, vs-competitors.jpg) with SEO alt text on every one
- **Launch banners** (shareable downloads at `/promo/...`):
  - Portrait 1080×1350 (WhatsApp/Instagram): `nexryde-launch-banner.png` + .jpg
  - Landscape 1600×900 (blog hero/social): `nexryde-launch-banner-wide.png` + .jpg
  - Driver recruitment portrait 1080×1350: `nexryde-driver-banner.png` + .jpg ("20 FREE TRIPS" + ₦345k earnings)
  - Driver recruitment landscape 1600×900: `nexryde-driver-banner-wide.png` + .jpg
  - All banners: Nano Banana-generated driver/rider scenes + real scannable QR pointing to Play Store + N icon centered in QR + wordmark only (matches designer's style). Generators at `/app/backend/gen_launch_banner.py` and `gen_driver_banner.py` — easy to duplicate.

## Mobile Experience Optimization (Feb 2026 — latest session)
- Audited all 9 pages at 390px mobile viewport. Found no horizontal overflow anywhere, but found excessive vertical whitespace on mobile from flat (non-responsive) Tailwind padding classes (`py-24`, `pt-32 pb-16`, `min-h-screen`) used identically across mobile/desktop.
- Applied responsive padding reductions (e.g. `py-24` → `py-14 sm:py-24`) across `AboutPage.js`, `ContactPage.js`, `SafetyPage.js`, `HowItWorksPage.js`, `BlogListPage.js`, `BlogPostPage.js`, `DownloadPage.js` (also `min-h-screen` hero → `sm:min-h-screen`), `FeaturesPage.js`, and shared `Footer.js` — desktop/tablet (`sm:` 640px+) spacing is pixel-identical to before; only mobile got tighter.
- Bumped tap targets to ~44px: mobile hamburger button (`p-2`→`p-2.5`), mobile nav links (`py-2`→`py-3`), Features page tier-filter chips (`py-2`→`py-3`, now 42px).
- `testing_agent_v3_fork`: 95% pass, 1 low-priority cosmetic note (tier-filter chip height) — fixed immediately after, self-tested at 42px. No functional/JS changes, pure CSS pass (iteration_3.json).

## Driver Onboarding Homepage Replacement (Feb 2026 — latest session)
- User supplied a complete standalone "Drive With Nexryde" HTML/CSS/JS driver-recruitment landing page and asked to replace the entire Home Page with it.
- **Decision (user-confirmed)**: Replace `/` entirely (old rider-focused `HomePage.js` DELETED). The new page keeps its **own standalone header/footer** (NOT the shared site `Navbar`/`Footer`) — `App.js`'s `hideSharedChrome` check now hides shared chrome on `pathname === "/"` as well as `"/app"`. All other routes (`/about`, `/features`, etc.) still show the shared Navbar/Footer unaffected.
- New file: `/app/frontend/src/pages/DriverOnboardingPage.js` — hero with trip-receipt visual, interactive earnings calculator (React state, formula: `keepOld = gross*(1-rate)`, `keepNew = gross-18000`), 3 feature groups, 3-step onboarding, Lekki–Epe service-area route, FAQ accordion, final CTA, WhatsApp link (+234 808 929 7811), mobile sticky download bar (IntersectionObserver-driven), iOS-vs-Android store-button ordering via `navigator.userAgent`.
- New file: `/app/frontend/src/pages/DriverOnboardingPage.css` — all selectors scoped under `.drv-onb` wrapper (dark navy `#0B0E1D` + lime green `#8FCB3F`, Archivo + IBM Plex Sans fonts) so it never leaks into the rest of the site's `#0a0e1a`/Unbounded/Chivo theme.
- `public/index.html` default title/meta/OG updated to "Drive With Nexryde" content since `/` is now this page.
- Meta Pixel intentionally **NOT implemented** (user chose to leave disabled). Download-button clicks are plain `<a target="_blank">` links with **no backend tracking** (user skipped that choice; default = no tracking, unlike the existing `/api/app` deep-link flow used only by the splash route).
- Fixed during build: literal `\u20A6` escape sequences don't interpret inside raw JSX text (only inside JS string literals) — all such Naira-symbol spots wrapped in `{"\u20A6"}` expressions. Tested via `testing_agent_v3_fork`: 100% pass, 0 bugs (iteration_2.json).

## Combined Rider+Driver Homepage Replacement (Feb 2026 — latest session)
- User uploaded a NEW `index.html` template ("Re-update the website") that combines BOTH riders and drivers on one landing page — this fully replaces the prior driver-only `DriverOnboardingPage.js` (deleted).
- New files: `/app/frontend/src/pages/HomePage.js` + `/app/frontend/src/pages/HomePage.css` (scoped under `.nx-home`, dark navy `#0A0E1A` + lime `#8BB956`, Instrument Sans font). `App.js` route `/` now renders `<HomePage />`; shared Navbar/Footer still hidden on `/` and `/app` only.
- Sections: combined hero (two path CTAs to `#ride`/`#drive`) with a rider photo + live chip overlays (₦0 commission, pickup code 4817) → `#ride` (8 rider features, trust/pickup-code mock cards, 3 steps) → `#drive` (real trip receipt ₦6,750/₦0/₦6,750, 3 facts: 0%/₦18,000/30 days free, earnings calculator — same formula `keepOld=gross*(1-rate)`, `keepNew=gross-18000`, "Pause trip" amber meter spotlight, 3 feature groups ×2 items, 3 join steps + needs list + WhatsApp link) → `#areas` (20 Lagos town chips) → `#faq` (Rider FAQ + Driver FAQ, 5 items each) → final duo download CTA → footer.
- Logo fixed to use the same icon+wordmark pattern as the shared `Navbar.js` (`ICON_URL` square mark + "NEX"/"RYDE" text) instead of the illegible padded PNG — matches brand consistency.
- WhatsApp (+234 808 929 7811), Play Store (`com.nexryde.app`) and Apple Store (`id6766440778`) links reused as-is; Meta Pixel stays disabled; no backend `/api/app` tracking wired to these buttons (same defaults as prior driver-page build).
- `testing_agent_v3_fork`: found & fixed 3 CSS bugs (mobile sticky bar showing on desktop, sticky header broken by `overflow-x:hidden` ancestor, sticky-bar button missing fill) — all fixed and verified (iteration_4.json). Main agent follow-up fixed logo legibility, footer nav 44px tap targets, and equal-width mobile store buttons.
- **Known backlog (resolved — see "Driver Invite-Link Forwarder + Ad-Tracking/Copy Correction Round" below)**: the blog post and `DownloadPage.js` previously said "20 free trips for new drivers", inconsistent with the homepage's "30 driving days free" — both have since been standardized to the approved "30 free trips" offer.

## Mobile Experience Deep Audit — Round 2 (Feb 2026 — latest session)
- User re-requested a dedicated mobile review, this time covering the brand-new combined homepage plus a regression spot-check of the rest of the site, at 360/390/414/600/768px via `testing_agent_v3_fork` (main agent's own screenshot tool could not render non-desktop viewports this session).
- Found & fixed 8 real mobile bugs: `.nx-home .stores` had no base flex layout (store buttons touched with 0 gap on tablet/desktop); store button labels wrapped to 3-4 lines at ≤480px (now single-line, smaller icon/text); WhatsApp onboarding link and nav links/rider-step cards had sub-44px tap targets (now ≥44px); shared `Footer.js` nav/email/phone/social/legal links were 17-36px tall on mobile (now ≥44px, desktop unchanged via `md:` overrides); shared `Navbar.js` mobile menu "Get the App" CTA was 40px (now 44px); the static pre-rendered blog page's "← All posts" back-link was 23px (now 44px).
- Main agent follow-up polish: fixed the homepage footer's sticky-bar logic to also hide once the `<footer>` scrolls into view (added a `footerRef` IntersectionObserver target) instead of leaving a 110px dead-space hack; showed the NEXRYDE wordmark in the shared `Navbar.js` on all widths (previously hidden below 640px, inconsistent with the homepage header) since it fits comfortably down to 360px; removed dead `.nx-home .store{height:48px}` CSS rule.
- All fixes verified via `testing_agent_v3_fork` (iteration_5.json): 100% pass, 0 open bugs.

## Landing Page Speed Fix (Feb 2026 — latest session)
- User flagged that paid ads ("Landing Page Views" campaign, ₦38.67/view) point to `https://nexrydeapp.com` and asked to monitor/optimize load speed to cut bounce rate.
- Root cause found via curl: the new homepage's hero image (`HomePage.js`) was requested from Unsplash with **no size/quality constraint**, downloading the full original photo at **5.5MB** — by far the single biggest contributor to slow load on the most important ad-landing page. Fixed to `?...&w=1000&q=80`, now **~180KB** (96% smaller), no visible quality loss (verified via screenshot). Also added `fetchpriority="high"` to the hero `<img>` since it's the LCP element.
- Also removed a render-blocking CSS `@import` for the "Instrument Sans" Google Font inside `HomePage.css` (which forced an extra serial network round-trip before any homepage styles could apply) and merged that font family into the site's single existing `<link rel="stylesheet">` Google Fonts request in `public/index.html`.
- JS (604KB) and CSS (96KB) bundles were already gzip-compressed with long-lived immutable cache headers (platform default via Cloudflare) — not a bottleneck. `AboutPage.js`'s Unsplash image was already correctly size-constrained (`w=800&q=80`); it was only the brand-new `HomePage.js` hero image that was missing this.
- Self-tested via curl (file size before/after) and a visual screenshot confirming no quality loss; deployed to production (`nexrydeapp.com`) via the deployment pipeline.

## Meta Pixel Activated (Feb 2026 — latest session)
- User provided their real Meta Pixel ID (3704259373055072) and the standard base snippet, previously left disabled by their own choice during the driver-onboarding page build.
- Called `integration_playbook_expert_v2` for the correct SPA pattern (raw script tags only fire `PageView` once on full page load; this app is a client-side-routed React SPA so that alone would under-report page views).
- Implemented: base `fbq('init', ...)` script added to `public/index.html` with `fbq.disablePushState = true` (disables Meta's own automatic history-listener to avoid double counting) and intentionally **no** inline `PageView` call. A new `MetaPixelTracker` component in `App.js` (same `useLocation` pattern as the existing `ScrollToTop` component) calls `fbq('track', 'PageView')` on initial mount and on every client-side route change, so every page (not just the first load) is tracked exactly once.
- Pixel ID is hardcoded (not a secret — it's a public client-side identifier, same category as a Google Analytics ID) per the integration playbook's guidance.
- Not implemented (not requested): CTA/download-click custom events (e.g. `Lead`), consent-gating. Flagged as a possible next step.
- Verified via curl (confirmed `disablePushState`/`init` present, no stray `PageView` call) and compile check; deployed to production.

## Exact-Spec Bug Fixes: Links, Pixel, Ad-Tracking Script (Feb 2026 — latest session)
- User reported 3 broken legal links ("not found") and supplied exact verbatim code for a Meta Pixel block and a custom ad-attribution script, with a strict "do not change anything else" constraint.
- **Fixed links**: `Footer.js` + `ContactPage.js` — replaced the dead `https://nexryde-backend-993913300770.us-central1.run.app` host (Privacy/Terms/Support) with `https://nexryde-ui.emergent.host`.
- **Meta Pixel**: replaced the earlier custom SPA-aware version (`disablePushState=true`, no inline `PageView`) with the user's exact verbatim snippet (literal `fbq('init', ...)` + `fbq('track','PageView')` in `public/index.html`). Removed the `MetaPixelTracker` React component from `App.js` added in the prior session — keeping it would have double-fired `PageView` on every load/route change, since Meta's default (non-`disablePushState`) behavior auto-tracks `pushState` navigation already.
- **Ad-tracking script**: added verbatim, right before `</body>` in `public/index.html`. Generates a `nx_vid` visitor id + captures UTM/`fbclid` params into `localStorage` (`nx_tags`, 7-day expiry), posts `page_view`/`store_click` beacons to `https://nexryde-ui.emergent.host/api/marketing/landing-event` (external endpoint, outside this codebase — currently 404s until the user builds it, expected/non-blocking), defines `window.nexrydeStoreUrl('android'|'ios')`, rewrites every `a[href*=play.google.com]` (including dynamically-added ones via `MutationObserver`) to append a UTM-carrying `&referrer=`, and fires `fbq('track','Lead', ...)` on store-button clicks.
- **QR code**: `config/appLinks.js`'s `PLAY_STORE_QR` now builds from `window.nexrydeStoreUrl('android')` (falls back to the plain URL if the global isn't defined yet) so scans on `/download` also carry attribution.
- Fixed one incidental React warning (`fetchpriority` → `fetchPriority` casing on the homepage hero image).
- `testing_agent_v3_fork` (iteration_6.json): 100% of requested checklist items pass — exact pixel snippet confirmed in source, no `disablePushState`, referrer correctly appended to every Play Store link site-wide (desktop+mobile), Apple links untouched, QR encodes the referrer URL, legal links point to the new host, no uncaught JS errors (only an expected external 404 from the not-yet-built `landing-event` endpoint). Deployed to production.

## App Store Campaign Link (Feb 2026 — latest session)
- Follow-up surgical edit (3 exact lines) to the same ad-tracking script: App Store buttons now resolve to `https://apps.apple.com/app/apple-store/id6766440778?pt=128351096&ct=<utm_campaign|utm_source|'nexryde', sanitized, 40 chars>&mt=8` instead of the plain App Store URL, so Apple Search Ads / App Store Connect can attribute iPhone installs per campaign. `tagPlayLinks()` (in `public/index.html`) now also retags every `a[href*=apps.apple.com]` the same way Google Play links are retagged (initial pass + `MutationObserver`). No App Store QR exists anywhere in the codebase, so that part of the request was a confirmed no-op.
- `testing_agent_v3_fork` (iteration_7.json): 100% pass — exact Apple URL verified on all 4 homepage Apple buttons + iOS mobile sticky bar across multiple UTM scenarios (campaign present, source-only fallback, no-UTM fallback to `nexryde`, special-character sanitization), Google Play referrer logic confirmed unaffected, zero console errors. Deployed to production.

## Launch Offer Campaign Rollout (Feb 2026 — latest session)
- User uploaded a full reference mockup (`index.html`) + a smaller paste-in snippet (`nexryde-launch-offer-snippet.html`), message just "check" — interpreted as: roll the "Launch Offer" campaign (riders get 25%-50% off every trip for a year; drivers now get a choice of ₦18,000/month OR ₦5,000/week, alongside existing 0% commission + 30 free driving days) into the live combined homepage.
- **New structural elements** (`HomePage.js`/`.css`): a green `.promo` bar above the header (site-wide launch-offer banner, not sticky, links to `#download`), and a two-column `.deal` card in the hero (Riders: up to 50% off / Drivers: 0% commission), both using the exact color values from the uploaded reference (which already matched the existing `--green`/`--panel`/`--line` design tokens).
- **Calculator feature addition**: a new "Your Nexryde plan" 2-option radio selector (₦18,000/month vs ₦5,000/week) added to the earnings calculator; math now uses a `PLANS` lookup (`{monthly:18000, weekly:5000*52/12≈21,667}`) instead of a fixed subscription fee, affecting `keepNew`/`gain`/the "pays off above" message/the foot note.
- **Copy updates**: hero rider path card, Ride/Drive section intros (Drive section didn't have an intro paragraph before, now does), first rider feature item ("Good fares on long trips" → "Launch discount on every trip"), new 6th rider FAQ item (discount Q&A, now open-by-default), driver FAQ pricing answers (mention both plans), final CTA duo cards, mobile sticky bar text, and homepage meta description/OG/twitter tags.
- `testing_agent_v3_fork` (iteration_8.json): 100% pass across all 12 review items (promo bar, deal card, calculator plan-selector math across multiple rate/plan combinations, FAQ counts/content, mobile 360-414px responsiveness, regression on ad-tracking/Pixel/referrer links — all unaffected). One environment-only finding (not a code bug): CRA's dev server doesn't hot-reload `public/index.html` meta tag edits — required a `supervisorctl restart frontend` in preview to serve the new tags; flagged for the deploy pipeline to double-check the production HTML head reflects the change. Applied one optional mobile polish (more compact promo bar at ≤480px) the testing agent suggested. Deployed to production.

## Consolidated Mobile Audit + App Store "Coming Soon" Cleanup (Feb 2026 — latest session)
- User asked (3rd time) to review/optimize mobile. Since the last deep pass (iteration_5), Meta Pixel + ad-tracking script (site-wide) and the Launch Offer campaign were added — ran one more consolidated `testing_agent_v3_fork` pass (iteration_9.json) across the WHOLE site to confirm everything still works together. Found 1 HIGH + 2 MEDIUM issues, all fixed:
  - **HIGH**: the static pre-rendered blog post (`frontend/scripts/prerender-blog-og.mjs` → `public/blog/.../index.html`) was missing the Meta Pixel + ad-tracking script entirely (ad clicks landing directly on this crawler-rendered page got zero attribution), and had stale copy ("nexryde.com/app" wrong domain, "iOS App Store coming soon"). Fixed at the **template level** (applies to all current/future blog posts): added the Pixel block + ad-tracking script, added a working App Store button next to the existing Play Store one in the bottom CTA, pointed the header "Get the App" button at `/api/app` (smart device redirect) instead of hardcoding Play Store, and fixed the 2 stale text strings in `src/data/blog.js`. Regenerated the static file via `node scripts/prerender-blog-og.mjs`.
  - **MEDIUM — stale "App Store: Coming Soon"**: discovered the App Store has actually been live and linked from the homepage for several iterations now, but `DownloadPage.js`, `Footer.js`, and `FeaturesPage.js` still hardcoded a disabled "Coming Soon" button/badge (not even driven by the `APP_STORE_COMING_SOON` flag in `config/appLinks.js` — that flag existed but wasn't wired to these 3 spots). Fixed: `appLinks.js` now exports a real `APP_STORE_URL` (campaign-tagged) and `APP_STORE_COMING_SOON=false`; all 3 components now render real, working App Store links matching the Play Store button styling. Also fixed `DownloadPage.js`'s `?ios=1` banner text and backend `server.py`'s `/api/app` route — iOS user-agents now redirect **directly** to the live App Store (with `pt`/`ct`/`mt` campaign params) instead of to `/download?ios=1`.
  - **MEDIUM**: `DownloadPage.js`'s QR `<img>` was missing explicit `width`/`height`, causing layout shift — added `220×220`.
- `testing_agent_v3_fork` (iteration_10.json): 100% pass, both backend (18/18 pytest, new `test_app_redirect_iter10.py`) and frontend. Zero open bugs; 2 optional nits (blog header CTA domain-smart-redirect, a stray doc-comment domain reference) — the first was applied, the second is cosmetic (code comment only, not user-facing).
- Known pre-existing backlog, resolved in the "Driver Invite-Link Forwarder + Ad-Tracking/Copy Correction Round" below: the blog post and `DownloadPage.js`'s marketing copy now matches the approved "30 free trips" offer site-wide.

## Driver Invite-Link Forwarder + Ad-Tracking/Copy Correction Round (Feb 2026 — latest session)
- **`/r/:code` forwarder**: New `frontend/src/pages/ReferralRedirect.js` + `App.js` route. `https://nexrydeapp.com/r/<CODE>` now client-side `window.location.replace()`s to `https://nexryde-ui.emergent.host/r/<CODE>`, preserving the code's exact case/characters (no true server 302 possible here since only `/api/*` routes to the backend on this platform; everything else is served by the React app, which matches the task's own documented fallback). Verified via real-browser test that the browser does land on `nexryde-ui.emergent.host/r/<CODE>`; that destination app currently returns a raw `{"detail":"Not Found"}` for an inactive test code instead of a friendly "code is not active" page — that is a gap in the **destination** app (a separate job this one has no access to), not in this forwarder.
- **Driver-offer copy standardized to "30 free trips"** everywhere (was inconsistently "20 free trips" in some places and "30 driving days free" in others — both now wrong per the explicit approved offer: 30 free trips, then ₦18,000/month or ₦5,000/week, 0% commission always). Fixed in: `HomePage.js` (8 spots), `features.js` (`ONBOARDING` object fully rewritten — it previously implied 0% commission forever with **no subscription mention at all**, contradicting the real offer), `FeaturesPage.js`, `DownloadPage.js`, `AboutPage.js`, `HowItWorksPage.js`, `blog.js` (~10 spots, also removed an unapproved "automatic 7-day extension" claim and all "free trial" phrasing per testing-agent follow-up), the static pre-rendered blog HTML (regenerated), and `index.html` og/twitter meta descriptions.
- **Fixed a wrong App Store URL** (`https://apps.apple.com/app/**apple-store**/id6766440778` — the extra `/apple-store/` segment isn't a real Apple URL pattern) found in **4 places**: `config/appLinks.js`, `public/index.html`'s tracking script, `backend/server.py`'s `/api/app` redirect, and `scripts/prerender-blog-og.mjs`. Canonical is now `https://apps.apple.com/app/id6766440778` everywhere (both URLs happened to 200, so this was a silent correctness bug, not a visible outage).
- **Direct hash-section navigation fix**: `https://nexrydeapp.com/#drive` and `/#ride` now reliably land scrolled to the right section even on a cold/direct load — new `HomePage.js` `useEffect` uses `requestAnimationFrame` + `document.fonts.ready` (bounded browser promise, not a timer/poll) to correct scroll position after layout/font-swap settles, offset for the sticky header height; also listens for `hashchange` so in-page nav + Back/Forward work. Query string is never touched.
- **Fixed an attribution-overwrite bug** in the ad-tracking script (`public/index.html` + mirrored in `scripts/prerender-blog-og.mjs`): previously, ANY visit carrying even a lone weak signal (e.g. just `fbclid`, no real campaign) would overwrite the full `nx_tags` localStorage record from an earlier genuine ad click, silently destroying campaign/content/term attribution. New rule (documented in code comments): a visit with `utm_campaign` always becomes the new record (last-campaign-click wins); otherwise a valid unexpired stored record is kept fully intact; a weak signal only seeds a record when nothing is stored yet.
- **Added Meta's extra ad macros** (`placement`, `site_source`) — captured into the first-party `nx_tags`/`send()` payloads for reporting, but deliberately **not** injected into the Google Play `referrer` string or the App Store `ct` param, to avoid risking the already-live Android app's existing referrer-parsing contract. Backend `/api/app` also logs these two fields (additive, non-breaking) in the `db.app_clicks` collection.
- **Added a Meta Pixel `StoreClick` custom event** (`fbq('trackCustom', 'StoreClick', {store, utm_campaign})`) fired on every store-button tap, so a mere click is no longer indistinguishable from a real conversion. The pre-existing `fbq('track', 'Lead', ...)` call is kept alongside it (not removed) in case any existing Meta campaign reporting/optimization already depends on it.
- **Confirmed out of scope / blocked** (reported, not faked): this repo's backend (`server.py`) has no driver/rider registration system, no "HQ" dashboard, and no Meta Ads/CAPI server-side integration — grepped the full backend to confirm. No `CompleteRegistration`/signup-equivalent event exists or was added anywhere; a store-button tap and a real registration remain clearly distinct events.
- `testing_agent` (iteration_11.json): 100% pass, backend (19/19 pytest) + frontend (all Playwright flows, mobile 390×844 + desktop). One optional nit (3 "free trial" phrases in blog copy) applied immediately after. Deployed to production.
- **Lead event removed from store-button taps (user-confirmed follow-up)**: user chose to remove the `Lead` event entirely (asked via `ask_human` since only the user's Meta Ads Manager account could confirm whether existing reporting/optimization depended on it, which is outside this codebase's visibility). Removed `fbq('track','Lead',...)` from both the Google Play and App Store click handlers in `public/index.html` and the mirrored `scripts/prerender-blog-og.mjs` (regenerated the static blog page). `StoreClick`, `PageView`, the first-party `send('store_click',...)` beacon, attribution/referrer logic, Android install referrer, App Store `ct` param, `nx_vid`, and all download-button destinations/design are untouched. Confirmed via grep + git history that `Lead` never existed anywhere else (no other form used it) and `CompleteRegistration` has never existed as a fired event anywhere in this repo. `testing_agent` (iteration_12.json): 100% pass (35/35 pytest + full frontend regression); found that the CRA dev server didn't hot-reload the edited `public/index.html` until a `supervisorctl restart frontend` — flagged for the deploy pipeline. Deployed to production.

## Play Store Launch Update (Feb 2026)
- `/app/frontend/src/config/appLinks.js` — single source of truth for `PLAY_STORE_URL`, `APP_STORE_URL`, `PLAY_STORE_QR`
- **HomePage**: Hero & bottom CTA replaced "Coming Soon / Join Waitlist" with external `<a>` → "Download on Play Store"
- **DownloadPage**: Fully rewritten — "Now Live on Google Play" badge, dual Play Store (live) + App Store (coming soon) store buttons, live-scannable QR code, 3-step install guide. Waitlist form removed.
- **Navbar**: "Get the App" CTA (desktop + mobile) now points directly to Play Store
- **Footer**: Play Store badge updated ("Get it on Google Play" + LIVE tag), new App Store "coming soon" card added
- **Smart deep-link**: `GET /api/app` backend endpoint + `/app` frontend splash route → Android bounces to Play Store with Play Install Referrer carrying UTM params; iOS/desktop → `/download?ios=1`. All clicks logged to `app_clicks` collection; `/api/app/stats` returns per-platform totals for marketing attribution.

## What's Been Implemented (v1.0 — Feb 2026)

### Icon & SEO Update (Feb 2026)
- Favicon: nexryde icon.jpeg (N logo with green/blue glow) used as browser tab icon and Apple touch icon
- Page title updated: "NEXRYDE — Ride Smart. Ride Safe."
- Full SEO meta tags added: description, keywords, Open Graph (Facebook/WhatsApp), Twitter Card
- Navbar updated: N icon + NEXRYDE wordmark (icon always visible, wordmark hidden on very small screens)
- Footer updated: N icon + NEXRYDE wordmark side by side

### Pages
- `/` — **Nexryde: Your Ride, Your Money** combined rider+driver homepage (standalone header/footer, replaces the driver-only onboarding page as of Feb 2026 — see "Combined Rider+Driver Homepage Replacement" above)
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
