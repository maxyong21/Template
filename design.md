# Daffodil Residency — Property Landing Page Demo
## Design & Implementation Brief for Claude Code

> **Status (7 Dec 2026):** Built and animated. The page is `landing.html`.
> This document is the current source of truth. It combines the original design brief, the animation enhancement brief and every decision made during the build.
> If you change the page, update this file in the same change.

---

## 1. Project objective

Build a polished, premium-looking **single-property landing page demo** for a property marketing company to showcase Daffodil Residency Condominium, Alam Suria, Puncak Alam, Selangor, Malaysia.

This is a **client presentation demo only**. It shows the quality of the design and how a property can be marketed online. It is not a production property portal.

Reference listing for all content and images:
https://thegreatproperty.com/property/daffodil-residency-condominium-alam-suria-puncak-alam/

Do not invent facts. Anything not on the reference listing is either omitted or shown as "Contact agent" (see §7).

### Primary goals
1. Make a strong first impression within the first screen.
2. Present the property through high-quality, image-led storytelling.
3. Make key property information easy to scan.
4. Give visitors a clear path to enquire, through the demo WhatsApp preview or the demo enquiry form.
5. Deliver a responsive, convincing experience on desktop and mobile.

### Scope limits (still in force)
- Demo only. No backend, database, CRM, authentication, analytics or payments.
- Do not deploy, commit, push, restart services, install dependencies or modify unrelated files without the user's approval.
- Inspect and report before changing anything (see §10).
- Keep the existing stack: static HTML, CSS and vanilla JS, with no build step.
- **WhatsApp is demo-only (user decision).** Buttons open a "Demo preview" dialog showing the prefilled message. They never open a real chat.
- **The enquiry form never sends or stores data.** It validates on the client and shows the demo confirmation.
- Do not fabricate testimonials, awards, developer credentials, occupancy, rental yields, returns, discounts or availability.

---

## 2. Creative direction

### Design concept
**"Modern Living, Within Reach."** A premium editorial property campaign in the spirit of architecture magazines and refined fashion-brand websites: elegant, contemporary and welcoming. It should be aspirational but credible, not ultra-luxury.

### Visual characteristics
Strong architectural photography. Large editorial serif headlines. Generous whitespace. Asymmetrical image compositions: overlapping intro images, an offset facility card, and a mosaic gallery. Minimal borders, hairline dividers and subtle shadows. Restrained motion (see §4).

### Colour palette (implemented as CSS custom properties in `landing.css`)
| Token | Value | Use |
|---|---|---|
| `--green` | `#193C32` | Primary brand: dark sections, solid buttons |
| `--green-deep` | `#10291F` | Footer, image backgrounds |
| `--green-soft` | `#24493E` | Hover state for green buttons |
| `--ivory` | `#F5F2EB` | Main light background |
| `--ivory-2` | `#ECE6DA` | Image placeholders |
| `--champagne` | `#C5AA7B` | Accent: buttons, rules, accents on dark |
| `--bronze` | `#765B31` | Champagne darkened for **small text on light backgrounds** (passes AA) |
| `--charcoal` | `#282B28` | Body text |
| `--white` | `#FFFFFF` | Highlights and floor plan sections |

Never use champagne for small text on ivory. Use bronze instead.

### Typography
- **Playfair Display** (400, 500, 400 italic) for headlines, numerals and the wordmark. The italic champagne "*Home.*" is the hero accent.
- **Inter** (400, 500, 600) for body text, labels, navigation and buttons.
- A fluid `clamp()` scale: `--fs-xs` through `--fs-hero`. Eyebrows are compact uppercase with 0.22em tracking and a leading rule.

---

## 3. Page structure and content (as built)

One continuous page, in this order. Every heading, label and text string comes from `assets/js/property-config.js`.

| § | Section (id) | What's there |
|---|---|---|
| A | **Navigation** | Wordmark `DAFFODIL RESIDENCY`. Links: Overview · Facilities · Gallery · Floor Plan · Location. `Enquire Now` button. Transparent over the hero, then solid ivory after 40px of scroll. Below 1025px it collapses to a hamburger menu. |
| B | **Hero** (`#top`) | Full-screen exterior artist's impression with a dark green gradient. Eyebrow `ALAM SURIA · PUNCAK ALAM`, headline `A Better Way to Call Home.`, the supporting line, and facts `850 sq ft · 3 Bedrooms · 2 Bathrooms`. Buttons: `Explore Property` and `WhatsApp an Agent` (demo). Image credit and a scroll cue. |
| C | **Introduction** (`#overview`) | `A Home Designed Around Everyday Living`. A large living-hall photo with an overlapping dining-hall photo, the intro copy, and the location label. |
| D | **Highlights** (`#highlights`) | `The Essentials, Clearly.` A 3×2 grid: 850 sq ft · 3 bedrooms · 2 bathrooms · 2 car parks (selected units: 3) · 354 residential units · Gated & Guarded. |
| E | **Facilities** (`#facilities`) | `Spaces to Enjoy, Moments to Make`. Two large photo cards: Swimming Pool, and Playground & Badminton Court (both artist's impressions). Then four icon tiles: Gymnasium · Jacuzzi · Multipurpose Hall · Gated & Guarded. *Icon tiles are used because the listing has no real photos of these, and stock photos must not pose as real facilities.* |
| F | **Interior gallery** (`#gallery`) | `A Closer Look Inside`. A 10-photo mosaic: living hall, kitchen, master bedroom ×2, dining, balcony, bedrooms 2 and 3, two bathrooms. Opens a photo viewer. Show-unit disclaimer underneath. |
| G | **Floor plan** (`#floor-plan`) | `A Layout That Makes Sense`. The real plan in a frame (`#DDDDDD`, matched to the plan image), stats (850 / 3 / 2), a room list, `Pricing: Contact for Latest Pricing`, and `View Floor Plan` plus `Enquire Now` buttons. |
| H | **Location** (`#location`) | `Connected to What Matters`. Google Maps embed (no API key) with an `Open in Google Maps` link, and a list of nearby places (see §7). |
| I | **Enquiry** (`#enquire`) | `Your Next Chapter Starts Here.` Name (required), phone (required) and an optional message. Button: `Request More Information`. Success text: *"Thank you! This is a demo enquiry form. Contact the agent directly on WhatsApp to continue."* Also a "Prefer to chat?" WhatsApp button (demo). |
| J | **Footer** (`#footer`) | Wordmark, location, quick links, a WhatsApp button (demo), the demo disclaimer and an image credit. |
| — | **Global** | Floating WhatsApp button (desktop). Sticky mobile bar `Enquire Now / WhatsApp`, hidden over the hero, form and footer. Shared photo viewer for the gallery, facilities and floor plan. WhatsApp demo dialog. |

---

## 4. Interaction and motion (as built)

### Direction
Apple-style smooth interface transitions, luxury real-estate pacing and subtle cinematic image movement. It should feel premium, never cartoonish. Enhance the design; never redesign it.

### Rules
- **Only** `transform` and `opacity` are animated. The one exception is the field focus line, which animates `background-size`.
- Easing: `--ease-out: cubic-bezier(.16,1,.3,1)` for reveals and zooms, `--ease: cubic-bezier(.22,.61,.36,1)` for interface changes. No bounce.
- Timing: interface changes 180–300ms · section reveals 500–800ms · hero entrance 700–1200ms per element · image zooms 800–1500ms.
- No infinite loops. The scroll cue plays four times and stops; the WhatsApp button has no pulse.
- No animation libraries. CSS transitions and keyframes, IntersectionObserver and `requestAnimationFrame` only.

### Implemented animations
| Area | Behaviour |
|---|---|
| Hero | Image fades in (1.2s), then a slow zoom from 1.0 to 1.06 over 14s, once. Eyebrow → headline → subtitle (slightly after) → facts → each button, every element rising over 1s with 100–150ms steps. Done by about 1.5s. Parallax at 0.22× scroll speed, desktop with a fine pointer only, and only while the hero is visible. |
| Scroll reveal | Each block fades up 24px over 0.75s, once. Its `.stagger` children follow 75ms apart (capped at 9 steps). `.img-settle` images ease from 1.12× to 1×. |
| Highlights | 850 / 3 / 2 / 2 / 354 count up once (ease-out; 1.5s for numbers ≥100, 0.9s otherwise), 90ms apart, with width locked while counting. Screen readers get the final value through a visually hidden span. |
| Gallery | Hover zoom to 1.05× over 1.2s with a champagne inner outline (mouse devices only). The viewer opens and closes with a fade plus scale. Photos cross-fade (about 200ms out, then in once loaded). Keyboard (←/→/Esc), swipe and focus return are kept. |
| Facilities | Cards lift 6px and a pre-drawn shadow layer fades in (0.45s). Image hover zoom. Cards enter one after another. |
| Navigation | CSS smooth scrolling to anchors. Navbar transparent-to-ivory transition. Mobile menu fades and slides (280ms) with its links following in turn, and the hamburger animates into an X. |
| Floor plan | Same viewer with a scale-in. Click or tap the plan to zoom 2× at that point; on desktop the zoom follows the mouse. A "Click or tap to zoom" hint shows. |
| Contact | A 2px green focus line grows from the left, the label shifts to bronze, and errors ease in. Buttons lift 2px with a single soft shine on primary buttons (mouse devices only). The WhatsApp button rises in once after 1.4s. The demo dialog animates in and out (Close, Esc, or clicking outside). |

### Safety and accessibility
- `.motion` is set in `<head>` unless the visitor prefers reduced motion. `.js-ready` is set by `landing.js` once rendering is complete. **Content is only hidden for an entrance when both classes are present**, so if the script fails, content stays visible.
- `prefers-reduced-motion: reduce` switches off every animation and transition. Counters show their final values and dialogs open instantly.
- Mobile (≤760px): shorter movement (`--rise: 14px`), quicker sequences (`--stagger: 45ms`), no parallax, no hover-only effects.
- Dialogs and the viewer keep focus inside, close with Esc, and return focus to the button that opened them.

---

## 5. Responsive design

Breakpoints used: **1024px** (tablet: hamburger menu, stacked split layouts, 2-column highlights, 3-column mosaic) · **760px** (phone: bottom-weighted hero gradient, full-width buttons, 2-column mosaic, sticky mobile bar, viewer controls at the bottom) · **420px** (small phones: tightened spacing).

Verified at 375, 768, 1024 and 1440px with no horizontal overflow. The sticky mobile bar hides over the hero, the enquiry section and the footer, so it never covers the form.

---

## 6. Images and assets

All images are real listing images, stored locally in `assets/images/daffodil/`. They were resized to JPEG with Windows' built-in imaging, so no tools were installed.

| Naming | Meaning |
|---|---|
| `<name>-sm.jpg` | Up to 800px wide (the `src`) |
| `<name>-lg.jpg` | Up to 1600px wide (used in `srcset` and the viewer). Only kept where the source was wider than about 1000px. |

| Used in | Files |
|---|---|
| Hero | `exterior` (artist's impression) |
| Introduction | `living-hall`, `dining-hall` |
| Facilities | `pool`, `facilities` (artist's impressions) |
| Gallery | `living-hall-view`, `kitchen`, `master-bedroom`, `dining-area`, `master-bedroom-view`, `balcony`, `bedroom-3`, `bedroom-2`, `bathroom`, `bathroom-2` |
| Floor plan | `floor-plan-lg` |
| Downloaded but unused | `yard`, `hallway` |

Rules: no image is reused across sections. Every image has width and height set and meaningful alt text. Below-the-fold images lazy-load, and the hero image is preloaded. Captions say "artist's impression" or "show unit" where that applies.

**Still missing (ask the client for these):** real photos of the gymnasium, jacuzzi and multipurpose hall. WebP/AVIF versions would need an approved tool such as `cwebp`.

---

## 7. Content accuracy and demo data

All content lives in **`assets/js/property-config.js`** (`window.PROPERTY`). Edit only this file to change content or reuse the template for another property.

| Item | Status | Shown as |
|---|---|---|
| 850 sq ft, 3 bed, 2 bath | ✅ On the listing | As stated |
| 2 car parks (selected units 3) | ✅ On the listing | As stated |
| 354 residential units, low density | ✅ On the listing | As stated |
| Gated & guarded | ✅ On the listing | As stated |
| Pool, gym, jacuzzi, multipurpose hall | ✅ On the listing | Facilities |
| Playground, badminton court | ✅ Shown in a listing image | Facility card caption |
| ECRL Puncak Alam Station ~1.3 km | ✅ Listing says "upcoming" | "Approx. 1.3 km" and "not yet operational" |
| Gombak Integrated Terminal, LATAR, UiTM, commercial area | ✅ On the listing, no distances | Without distances |
| Price | ❌ Not on the listing | "Contact for Latest Pricing" |
| Completion / year built | ⚠️ Listing contradicts itself (2027 vs 2025) | Omitted |
| Developer, tenure | ❌ Not on the listing | Omitted |
| "Landscaped surroundings" | ❌ Not stated | Omitted |
| Phone +6017-976 0072 | ✅ Sales line on the listing | Shown in the WhatsApp demo dialog |
| WhatsApp number | ⚠️ Not confirmed as WhatsApp | `contact.whatsappNumber`; demo mode stays on |
| Map pin | ⚠️ No coordinates on the listing | Search by name, `location.mapQuery`. Check the pin before presenting. |

To switch WhatsApp to live chat later: set `contact.demoMode: false` in the config, and the buttons will open `https://wa.me/<number>?text=<encoded message>`. Get the user's approval first and confirm the number.

---

## 8. Technical implementation

| File | Role |
|---|---|
| `landing.html` | Semantic page structure with empty containers per section. It loads the fonts, `landing.css`, then `property-config.js` and `landing.js`. |
| `assets/css/landing.css` | Design tokens, layout, components, responsive rules and the motion system. |
| `assets/js/property-config.js` | All demo content (single source). |
| `assets/js/landing.js` | Renders the page from the config (text via `textContent` only), plus navigation and menu, photo viewer, floor plan zoom, WhatsApp demo dialog, form validation, scroll reveal, counters and parallax. |
| `assets/images/daffodil/` | Local images (§6). |

- No dependencies, no build step and no server needed. The only external resources are Google Fonts and the Google Maps embed.
- **Preview:** open `landing.html` directly in a browser, with an internet connection for the fonts and map.
- **Testing used:** headless Edge for layout checks at four widths (overflow, broken images, console errors), scripted interaction tests, and real-time animation tests through the DevTools protocol. Headless "virtual time" does not run animation frames, so animation checks must run in real time.

---

## 9. Acceptance checklist

- [x] The page has a visually impressive first screen.
- [x] The overall style feels premium, editorial and consistent.
- [x] The property name and location are clear.
- [x] Property specifications are easy to scan.
- [x] The facilities section is image-led (with icon tiles where no real photos exist).
- [x] The gallery opens and closes correctly, with transitions.
- [x] The floor plan can be enlarged and zoomed.
- [x] The location section is useful and makes no unsupported claims.
- [x] The WhatsApp button shows the demo preview with the prefilled message (demo mode, by user decision).
- [x] The demo form validates and shows the demo confirmation without sending data.
- [x] Navigation anchors work.
- [x] Mobile navigation works.
- [x] The sticky mobile bar does not obstruct content.
- [x] The layout works at mobile, tablet and desktop widths.
- [x] No broken images, dead controls, console errors or horizontal overflow.
- [x] Animations respect reduced motion and never leave content hidden if the script fails.
- [x] No unrelated files or functionality have been changed.

Open items: confirm the WhatsApp number and map pin, and source real gym, jacuzzi and hall photos.

---

## 10. Claude Code working instructions

Work in two stages for every change request.

### Stage 1 — Inspect and report (do not edit yet)
1. Inspect the current files listed in §8, and read this document.
2. Identify what already exists and can be reused.
3. Explain the approach and list the files you intend to change.
4. Flag any unverified content (§7) and any dependencies you think are needed. Do not install them.
5. Stop and wait for approval.

### Stage 2 — Build after approval
1. Change only what was approved, within the existing stack.
2. Do not redesign, and do not change the palette, typography, content or layout unless that was approved.
3. Do not install dependencies, run destructive commands, commit, push or deploy.
4. Test at 375, 768, 1024 and 1440px, with reduced motion, and with the script blocked.
5. Report: files modified, features completed, remaining placeholders, unverified facts, and how to preview.
6. **Update this `design.md`** so it stays the source of truth.

---

## Change log

| Date | Change |
|---|---|
| 7 Dec 2026 | Initial build from the original brief. Local images, single config file, WhatsApp set to demo mode. |
| 7 Dec 2026 | Polish: floor plan frame colour matched to the plan, highlight rows aligned, stray footer padding removed on mobile. |
| 7 Dec 2026 | Animation enhancement (from the animation brief): cinematic hero, staggered reveals, counters, viewer and floor plan transitions, menu and dialog transitions, form focus effects, WhatsApp button entrance, script-failure safety. |
| 7 Dec 2026 | This document updated to reflect the built state. |
| 7 Dec 2026 | The logo (header and footer) now links to `index.html`, the design chooser page, instead of the top of the page. |
