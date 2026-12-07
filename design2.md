# Daffodil Residency — Property Landing Page, Design 2
## "Warm Lifestyle / Family": Design & Implementation Brief for Claude Code

> **Status (7 Dec 2026):** Built. The page is **`landing2.html`**, a single self-contained file (CSS in a `<style>` block, no JavaScript).
> This is the second creative direction for the same property. Design 1 (`landing.html`, documented in `design.md`) is the editorial green and ivory version. **Keep both.** They are alternatives to show the client side by side.
> This document is the source of truth for Design 2. If you change the page, update this file in the same change.

---

## 1. Project objective

Build a warm, family-focused **single-property landing page demo** for a property agent to market Daffodil Residency Condominium, Alam Suria, Puncak Alam, Selangor, Malaysia.

Where Design 1 says *"look at this beautiful building"*, Design 2 says *"picture your family living here"*. It sells the **life** inside the unit: mornings in the kitchen, the kids at the playground, evenings in the living hall. Specs (size, rooms, floor plan) stay visible at all times, so the page still works as a product description page.

Reference listing for all content and images (same as Design 1):
https://thegreatproperty.com/property/daffodil-residency-condominium-alam-suria-puncak-alam/

### Primary goals
1. Make an emotional, warm first impression, with the key facts visible in the first screen.
2. Tell a day-in-the-life story that connects real rooms and facilities to everyday moments.
3. Keep the hard facts (850 sq ft, 3 bed, 2 bath, floor plan, location) one glance away at all times.
4. Speak directly to the likely buyers: young families, first-home buyers and upgraders.
5. Give a clear, friendly path to enquire or book a viewing.

### Scope limits
- **Demo only.** No backend, database, CRM, analytics or payments.
- **HTML and CSS only. No JavaScript at all** (user decision: "I just need HTML and CSS, this is a demo"). Every interaction must work with CSS and native HTML (see §9).
- **One file:** `landing2.html`, with all CSS embedded in its `<style>` block (user decision: "work in landing2.html"). Reuse `assets/images/daffodil/` as is. Do not modify `landing.html`, `landing.css`, `landing.js`, `property-config.js` or `design.md`.
- Content is written **directly in the HTML**, because `property-config.js` needs JS to render. Every fact must match `design.md` §7.
- **WhatsApp is demo-only.** Buttons open a "Demo preview" panel showing the prefilled message. They never open a real chat.
- **The form never sends or stores data.**
- Do not fabricate testimonials, awards, developer credentials, occupancy, rental yields, returns, discounts, availability, nearby schools or travel times.
- Do not deploy, commit, push or install anything without the user's approval.

---

## 2. Research notes: how property sites sell homes, and what Design 2 borrows

| Pattern seen on developer and agent sites | Why it works | How Design 2 uses it |
|---|---|---|
| **Lifestyle-first hero** ("Live here", not "Buy this") | Buyers decide emotionally first, then justify with facts | Hero headline about belonging, plus a "sticker" card with the three key facts |
| **Sticky quick-facts / spec bar** | Visitors scroll for the story but keep checking size and price | A slim bar that sticks to the top after the hero: size · rooms · car parks · security · "Get Pricing" |
| **Day-in-the-life storytelling** | Turns rooms into moments people can picture themselves in | "A Day at Daffodil" timeline, 7am to 10pm |
| **"Who it's for" persona blocks** | Helps the visitor self-identify quickly | Three cards: Young Families · First Home · Room to Upgrade |
| **Bento-grid amenities** | Shows many facilities at once without a long list | Big photo tiles for pool and playground, small icon tiles for the rest |
| **Room-by-room tour, swipeable** | Feels like walking through a show unit, mobile-native | Even 3 × 3 grid on desktop; scroll-snap swipe strip on touch sizes, with room-name chips |
| **Annotated floor plan** | Plans are hard to read; labels make them friendly | Numbered pins on the plan with a matching legend |
| **Neighbourhood cards** | Location is the second biggest decision factor | Cards for each nearby place, with honest distance labels |
| **FAQ accordion** | Answers objections before the visitor leaves | `<details>` accordion with only listing-backed answers |
| **WhatsApp as primary CTA** (strong in Malaysia) | Lowest-friction contact channel locally | Floating WhatsApp pill, a mobile CTA bar and the enquiry card (all demo) |

---

## 3. Creative direction

### Concept
**"Home Is Where the Day Unfolds."** Sun-warmed, friendly and reassuring. Think of a modern family lifestyle magazine, not a luxury brochure. Warm, but never childish or cartoonish.

### Colour palette (CSS custom properties in the `<style>` block of `landing2.html`)
| Token | Value | Use |
|---|---|---|
| `--cream` | `#FBF5EC` | Main background |
| `--sand` | `#F1E4D1` | Alternate sections, icon tiles, image placeholders |
| `--terracotta` | `#C8643B` | Accent: decorative shapes, squiggles, **large** headline accents (≥24px), pins |
| `--terracotta-deep` | `#9E4A28` | **Primary buttons** (white text, 6.1:1) and **small accent text** on cream (5.6:1) |
| `--olive` | `#5E6B47` | Secondary accent: chips, icons, timeline dots, secondary buttons |
| `--cocoa` | `#3A2A22` | Body text, dark sections (footer and enquiry) |
| `--butter` | `#F3C969` | Small highlights: sticker card dot, time labels on dark, focus ring |
| `--white` | `#FFFFFF` | Cards |

**Contrast rule:** never put white or small text on `--terracotta`, because it fails AA (3.9:1). Use `--terracotta-deep` for anything that is text or holds text.

### Typography
- **Fraunces** (Google Fonts, 400, 600 and 400 italic, optical size on) for headlines and numerals. It is a soft, rounded serif and friendlier than Playfair. Accent words are set in italic terracotta, for example "A Place to *Belong.*"
- **DM Sans** (400, 500 and 700) for body text, labels, buttons and chips.
- Fluid scale with `clamp()`: `--fs-xs` 0.8rem through `--fs-hero` `clamp(2.6rem, 6vw, 5.2rem)`. Body text is 1.0625rem with a line height of 1.65.
- Eyebrows are small caps in DM Sans 700 with 0.14em tracking and a small terracotta dot before them, instead of Design 1's rule.

### Shape language
- Large radii: `--r-lg: 32px` (cards and images), `--r-md: 20px`, pill buttons `999px`.
- **Arch-topped images** (`border-radius: 999px 999px 32px 32px`) on the hero and timeline images. This is Design 2's signature shape.
- Soft **blob** backgrounds, drawn as inline SVG in `--sand`, behind the hero and persona sections.
- A hand-drawn style **squiggle underline**, drawn as inline SVG in terracotta, under one key word per major heading.
- Shadows are warm-tinted: `0 18px 40px -18px rgba(58,42,34,.25)`.

### Voice
Second person, warm and short. "Your mornings start here." Avoid hype words such as "luxurious", "exclusive" and "world-class". Every emotional line must still be true of the real unit.

---

## 4. Page structure and content

One continuous page, in this order. Section ids are the anchor targets.

| § | Section (id) | Layout and content |
|---|---|---|
| A | **Navigation** (`#top` header) | Cream bar. Wordmark: `Daffodil` in Fraunces plus a small terracotta daisy SVG. Links: The Home · A Day Here · Facilities · Room Tour · Floor Plan · Neighbourhood. Pill button `Book a Viewing` linking to `#enquire`. Below 1025px: hamburger built from a **checkbox toggle** (`<input type="checkbox" id="menu">` with `<label for="menu">`), and the menu slides down. |
| B | **Hero** (`#home`) | **Split layout**, 55/45. **Left:** eyebrow `ALAM SURIA · PUNCAK ALAM`; headline `Room to Grow. A Place to *Belong.*` with a squiggle under "Grow"; sub-line *"A 3-bedroom family home at Daffodil Residency, in a gated, low-density community of just 354 homes."*; pills `Book a Viewing` (primary) and `WhatsApp Us` (secondary, demo). **Right:** `exterior` in an arch mask on a sand blob, caption "Artist's impression". A floating white **sticker card** overlaps the bottom-left of the image: `850 sq ft · 3 Bed · 2 Bath`, with a small butter dot. |
| C | **Sticky facts bar** (`.factbar`) | Directly after the hero, `position: sticky; top: 0`. White, with a hairline bottom border. Five items, each icon plus text: `850 sq ft` · `3 Bedrooms` · `2 Bathrooms` · `2 Car Parks*` · `Gated & Guarded`, plus a pill `Get Latest Pricing` linking to `#enquire`. *Footnote in the floor plan section: "*Selected units: 3 car parks."* Once the bar is stuck, the main nav scrolls away, so the bar becomes the page header. On phones it becomes a horizontal scroller of chips (no wrap). |
| D | **A Day at Daffodil** (`#day`) | Heading `A Day at *Daffodil*`. A vertical **timeline** with a dotted olive line down the centre and five moments that **zig-zag** (image left and text right, then swap). Each has a time chip, a title, one or two sentences and an arch-masked photo: **7:00 am, "Slow breakfasts"**: `kitchen` · **1:00 pm, "Lunch together"**: `dining-hall` · **5:30 pm, "Fresh air, your own corner"**: `balcony` · **8:00 pm, "Family time"**: `living-hall` · **10:00 pm, "Rest easy"**: `master-bedroom`, with the copy noting a gated & guarded community. A show-unit disclaimer sits under the timeline. |
| E | **Made for…** (`#for-you`) | Heading `Made for *Your* Next Chapter`. Three white cards on a sand blob, each with an olive line icon: **Young Families**: 3 bedrooms, playground and pool, gated & guarded. **First Home**: practical 850 sq ft layout, 2 car parks. **Room to Upgrade**: a third bedroom for a study or guests, 2 bathrooms. Each card ends with a text link: `See the floor plan →` or `See the facilities →`. Only features from the listing. |
| F | **Facilities** (`#facilities`) | Heading `Everything *Close* to Home`. A **bento grid** (4 columns on desktop). Large tile 2×2: `pool`, "Swimming Pool", caption "Artist's impression". Large tile 2×1: `facilities`, "Playground & Badminton Court", caption "Artist's impression". Four small **sand icon tiles** (no photos, as in Design 1, so stock photos never pose as real facilities): Gymnasium · Jacuzzi · Multipurpose Hall · 24-hour-style shield icon labelled "Gated & Guarded" only (no "24-hour" text, because it isn't on the listing). |
| G | **Room Tour** (`#tour`) | Heading `Take a *Look* Around`, with the lead line and a hint ("Tap a photo to enlarge" on desktop, "Swipe to explore →" on touch sizes) on one baseline. **Balanced layout:** every card is the **same size and shape** (r = 24px, cream room-name chip bottom-left), and the photos sit **inside the same content width as the heading**, so left and right edges line up with the rest of the page. **Desktop (>1024px):** an even **3 × 3 grid** of 4:3 cards, so all nine rooms are visible at once and nothing runs off the screen. **Tablet and phone (≤1024px):** the same cards become a **scroll-snap swipe strip** held inside the page margins (about 2.2 cards per view on tablet, 1.15 on phone, cards 4:5 on phone), with a thin terracotta scrollbar the same width as the content. Rooms: Living Hall (`living-hall-view`) · Dining Area (`dining-area`) · Master Bedroom (`master-bedroom-view`) · Bedroom 2 (`bedroom-2`) · Bedroom 3 (`bedroom-3`) · Hallway (`hallway`) · Bathroom 1 (`bathroom`) · Bathroom 2 (`bathroom-2`) · Utility Yard (`yard`). Each card links to its **`:target` lightbox** (§9), which shows the `-lg` image where one exists. A show-unit disclaimer sits underneath. |
| H | **Floor Plan** (`#floor-plan`) | Heading `A Layout That *Works*`. **Left (60%):** `floor-plan-lg` in a white rounded frame, with **numbered terracotta pins** (absolutely positioned with % values, calibrated to the image during the build) for 1 Living, 2 Dining, 3 Kitchen, 4 Master Bedroom, 5 Bedroom 2, 6 Bedroom 3, 7 Bathrooms, 8 Balcony, 9 Utility Yard (labels must match what the plan image shows). Pins carry a CSS tooltip on hover and focus. Link `Open full-size plan ↗` (opens the image in a new tab, because there is no JS zoom). **Right (40%):** big Fraunces stats `850` sq ft / `3` bed / `2` bath; a numbered legend matching the pins; a `<details>` element "Room sizes" containing "Ask the agent for detailed room dimensions."; a pricing line `Contact for Latest Pricing`; the car-park footnote; and buttons `Enquire About This Layout` and `WhatsApp Us`. |
| I | **Neighbourhood** (`#neighbourhood`) | Heading `Life *Around* the Corner`. **Left:** a stack of cream cards with icon, name and honest label: **ECRL Puncak Alam Station**, "Approx. 1.3 km · upcoming, not yet operational" · **Gombak Integrated Terminal** · **LATAR Expressway** · **UiTM Puncak Alam** · **Commercial area nearby**. No distances unless they are on the listing. **Right:** the Google Maps embed (`https://www.google.com/maps?q=Daffodil+Residency,+Alam+Suria,+Bandar+Puncak+Alam,+Selangor&output=embed`, the same query as Design 1, no API key) with rounded corners and a link `Open in Google Maps ↗`. |
| J | **FAQ** (`#faq`) | Heading `Good *Questions*`. Accordion of `<details>` elements, with only the first one open. **How big is the unit?** 850 sq ft, 3 bedrooms, 2 bathrooms. · **How many car parks?** 2 (selected units: 3). · **How big is the development?** 354 residential units, gated & guarded. · **What facilities are there?** The list from §4F. · **Is it near public transport?** The upcoming ECRL Puncak Alam Station is approx. 1.3 km away (not yet operational). · **What's the price, tenure and completion date?** "Please contact the agent for the latest details." |
| K | **Enquiry** (`#enquire`) | A **cocoa** section with a large cream card. Heading `Let's Find *Your* Home.` Fields: Name (required), Phone (required, `type="tel"`, `pattern="[0-9+\-\s]{8,15}"`), "I'd like to…" radio pills (Book a viewing · Get pricing · Ask a question, default the first), and Message (optional). Button: `Send Enquiry`. The form uses `action="#thanks"` and `method="get"`, so native validation runs and it then jumps to the **`#thanks` `:target` panel**: *"Thank you! This is a demo enquiry form and nothing was sent. Contact the agent on WhatsApp to continue."* Below the card: "Prefer to chat?" and `WhatsApp Us` (demo). |
| L | **Footer** | Cocoa-deep (`#2A1E18`). Wordmark, location, quick links, `WhatsApp Us` (demo), the demo disclaimer ("Demo page for presentation purposes. Images are artist's impressions or show units.") and the image credit to the reference listing. |
| — | **Global** | A **floating WhatsApp pill** (bottom right, desktop) opens `#wa-demo`. A **mobile CTA bar** (≤760px, fixed bottom: `Book a Viewing` / `WhatsApp`), with `padding-bottom` on `body` so it never covers the footer or form. The **`#wa-demo` panel** (`:target` modal) shows "Demo preview", the agent label "Property consultant", the number +6017-976 0072 and the prefilled message: *"Hi, I'm interested in Daffodil Residency, Alam Suria, Puncak Alam. Could you share the latest pricing, promotions and available units?"*, plus a Close link to `#`. |

---

## 5. Motion (CSS only)

### Direction
Gentle and friendly: things **rise and settle softly**, like a page turning. Nothing bounces, spins or loops forever.

### Rules
- Animate only `transform` and `opacity`.
- Easing: `--ease-out: cubic-bezier(.16,1,.3,1)` for entrances and `--ease: cubic-bezier(.22,.61,.36,1)` for UI changes (the same tokens as Design 1).
- Timing: UI changes 200–300ms · reveals 600–800ms · hero entrance 800–1000ms per element.
- No animation library and no JS.

### Animations
| Area | Behaviour | Technique |
|---|---|---|
| Hero | Eyebrow, headline, sub-line and buttons rise 20px and fade in, 120ms apart. The arch image scales from 0.96 to 1 and fades. The sticker card arrives last (about 0.9s), then **floats** up and down 6px over 6s for **2 cycles only**. | `@keyframes` with `animation-delay`, and `animation-iteration-count: 2` on the float |
| Squiggle underlines | Draw in from left to right once, when the heading is in view. | The squiggle is an SVG background on `.sq::after`, revealed with `scaleX` (transform only). Section headings use a named `view-timeline` inside the `@supports` block; the hero squiggle uses a delayed keyframe. It is drawn statically otherwise. |
| Scroll reveals | Sections, timeline moments, persona cards and bento tiles fade up 24px as they enter the viewport. Timeline images slide in from their own side (±32px). | `animation-timeline: view(); animation-range: entry 0% entry 60%;` **inside `@supports (animation-timeline: view())`**. Browsers without support (currently Firefox and older Safari) show everything statically, so content is **never hidden**. |
| Timeline line | The dotted centre line "grows" as you scroll through the section. | `scaleY` with `animation-timeline: view()`, inside the same `@supports` |
| Cards and tiles | Lift 4–6px with a stronger warm shadow on hover, and the image zooms to 1.05 over 0.9s. | `transition` inside `@media (hover: hover)` only; shadow by fading a pre-drawn `::after` layer |
| Buttons | Lift 2px on hover, press down 1px on `:active`. Butter focus ring on `:focus-visible`. | `transition` |
| Carousel | Smooth snapping; cards settle at the start edge. | `scroll-snap-type: x mandatory`, `scroll-behavior: smooth` |
| Lightbox and WA modal | Backdrop fades in and the panel scales from 0.96 to 1. | `:target` with `visibility` + `opacity` transition (visibility switched with a delay so it never blocks clicks while hidden) |
| Mobile menu | Panel slides down 12px and fades in; the hamburger lines turn into an X. | `#menu:checked ~ …` sibling selectors |
| FAQ | Chevron rotates 180°; content fades in. | `details[open]` selectors (no height animation) |
| Anchors | Smooth scroll, with `scroll-margin-top` on sections so headings clear the sticky facts bar. | `html { scroll-behavior: smooth }` |

### Accessibility
- `@media (prefers-reduced-motion: reduce)` turns off **all** animations and transitions and sets `scroll-behavior: auto`. Content is shown in its final state.
- The default (no-animation) state is always the visible state. Animations only start *from* hidden inside `@supports` and motion-OK media queries.
- Mobile (≤760px): rise distance 14px, no side slide-ins, no hover effects.

---

## 6. Responsive design

| Breakpoint | Changes |
|---|---|
| **> 1024px** | Layouts as described in §4. Content max width 1200px. |
| **≤ 1024px** | Hamburger menu. Room tour grid becomes a swipe strip (about 2.2 cards per view). Hero stacks, image first with the sticker card kept. Timeline becomes a **single column** with the line on the left and images above the text. Personas use 2 columns plus 1. Bento grid uses 2 columns. Floor plan stacks, with the plan first. Neighbourhood stacks, with the map below. |
| **≤ 760px** | Hero buttons full width. Facts bar becomes a horizontal chip scroller. Personas and bento use 1 column (large photo tiles first). Room tour shows about 1.15 cards so the next one peeks. Lightbox controls move to the bottom. Mobile CTA bar appears. Floating WhatsApp pill is hidden (the CTA bar replaces it). |
| **≤ 420px** | Tighter section padding (`--space-section` from 120px down to 64px) and smaller radii (24px to 20px). |

Test at **375, 768, 1024 and 1440px**, with no horizontal overflow (the carousel scrolls inside its own container only).

---

## 7. Images and assets

All images already exist in `assets/images/daffodil/`. Nothing new needs downloading. **Every image is used exactly once.** Use `srcset` with `-lg` where it exists, and set `width`, `height`, meaningful `alt`, and `loading="lazy"` below the fold. Preload the hero image.

| Section | File(s) | `-lg` available | Caption |
|---|---|---|---|
| Hero | `exterior` | yes | Artist's impression |
| A Day at Daffodil | `kitchen`, `dining-hall`, `balcony`, `living-hall`, `master-bedroom` | no | Show unit |
| Facilities | `pool`, `facilities` | yes, yes | Artist's impression |
| Room Tour | `living-hall-view`, `dining-area`, `master-bedroom-view`, `bedroom-2`, `bedroom-3`, `hallway`, `bathroom`, `bathroom-2`, `yard` | `living-hall-view`, `master-bedroom-view`, `bedroom-3`, `bathroom` | Show unit |
| Floor Plan | `floor-plan-lg` | — | — |

Design 2 uses `hallway` and `yard`, which Design 1 left unused.

**Icons:** small inline SVG line icons (1.75px stroke, rounded caps) drawn in the page, so there are no icon fonts or external requests. Needed: ruler/area, bed, bath, car, shield, pool, dumbbell, jacuzzi/bubbles, hall/people, train, road, graduation cap, shop, pin, WhatsApp, chevron, close, daisy logo.

**Still missing (ask the client):** real photos of the gymnasium, jacuzzi and multipurpose hall; any real lifestyle photography (families, residents) to replace the show-unit images in the timeline.

---

## 8. Content accuracy

The fact table in **`design.md` §7 applies unchanged.** In short: 850 sq ft · 3 bed · 2 bath · 2 car parks (selected units 3) · 354 units · gated & guarded · pool, gym, jacuzzi, multipurpose hall · playground and badminton court (from an image) · ECRL approx. 1.3 km and upcoming · Gombak Integrated Terminal, LATAR, UiTM and the commercial area without distances. Price, completion, developer and tenure are shown as "contact agent" or left out.

Extra rules for Design 2's lifestyle copy:
- **Personas and the timeline** may describe how a family *could* use real spaces. They must not claim views, orientation (for example "morning sun"), noise levels, school catchments, community events or a clubhouse. None of these are on the listing.
- **FAQ** answers only from the table above; everything else answers "Please contact the agent".
- No "24-hour" security, "freehold", "move-in ready", "limited units" or "promotion" claims.
- No people, family or testimonial photos or quotes unless the client supplies real ones.

---

## 9. Technical implementation

### Files
| File | Role |
|---|---|
| `landing2.html` | Complete semantic page with all content inline, plus an inline SVG icon sprite. Loads Google Fonts (Fraunces and DM Sans). The `<style>` block holds tokens, base, components, sections, overlays, motion, responsive rules and reduced motion, in that order with numbered comment headers. **No `<script>` tags.** |
| `assets/images/daffodil/` | Existing images (§7). |

External resources: Google Fonts and the Google Maps iframe only. Preview by opening `landing2.html` directly in a browser.

### CSS-only interaction techniques
| Feature | Technique | Notes |
|---|---|---|
| Mobile menu | Hidden checkbox plus `<label>` and the `:checked ~` sibling selector | The label gets `role="button"`, `aria-label` and `tabindex="0"`. Menu links sit inside the panel; tapping one jumps to its anchor (the menu stays open, which is an accepted demo trade-off, or each link can also be a `<label for="menu">` wrapper). |
| Photo lightbox | One `<div id="lb-N" class="overlay lightbox">` per photo, shown with `:target` | Prev/next arrows are links to `#lb-N±1`; Close links to `#tour` so the page returns to the carousel. |
| WhatsApp demo | `#wa-demo` panel shown with `:target` | Close goes to `#` (or back to the section it was opened from). |
| Enquiry confirmation | `form action="#thanks" method="get"` plus `#thanks:target` | Native `required` and `pattern` validation with styled `:user-invalid` states. Data only appears in the page's own URL and is never sent. |
| Field states | `:focus-visible`, `:user-invalid`, `:placeholder-shown` | A floating-label effect is optional; plain labels above the fields are fine. |
| FAQ and room sizes | `<details>` and `<summary>` | Custom chevron, with the default marker removed. |
| Carousel | `overflow-x: auto` with `scroll-snap` | Keyboard-scrollable (`tabindex="0"`, `aria-label`). |
| Sticky facts bar | `position: sticky` | Sections get `scroll-margin-top` equal to the bar height. |
| Floor plan pins | Absolutely positioned `<button>`/`<span tabindex="0">` with `:hover` and `:focus` tooltips | Percent positions, so pins scale with the image. |
| Scroll animations | `animation-timeline: view()` inside `@supports` | Progressive enhancement only. |

### Known trade-offs of going without JavaScript (accepted for the demo)
- `:target` modals add browser history entries and cannot trap focus or close with Esc. Every modal has a visible Close link, and the content behind it stays reachable.
- No pinch or click zoom on the floor plan. "Open full-size plan" opens the image in a new tab instead.
- No number count-up animation (Design 1 has one).
- Scroll-driven reveals only play in browsers that support them; others show static content, which is fine.
- The menu does not close itself after a link is tapped (unless links double as labels).

---

## 10. Acceptance checklist

- [ ] The first screen feels warm and family-oriented, and shows 850 sq ft · 3 Bed · 2 Bath.
- [ ] It looks clearly different from Design 1 (palette, type, shapes and layout), yet just as polished.
- [ ] The sticky facts bar stays visible while scrolling and never covers section headings.
- [ ] The day timeline reads well on desktop (zig-zag) and mobile (single column).
- [ ] Persona and FAQ copy contain only listing-backed facts (§8).
- [ ] The facilities bento grid has no stock photos posing as real facilities.
- [ ] The room tour is an even 3 × 3 grid on desktop, aligned with the heading; on touch sizes it swipes and snaps inside the page margins; every photo opens and closes in the lightbox.
- [ ] The floor plan pins line up with the rooms in the image, and the full-size link works.
- [ ] The map embed and "Open in Google Maps" link work.
- [ ] The form blocks empty or invalid submissions and shows the `#thanks` demo message.
- [ ] Every WhatsApp button opens the demo preview, never a real chat.
- [ ] The mobile menu opens and closes.
- [ ] The mobile CTA bar never covers the form or footer content.
- [ ] No horizontal overflow at 375, 768, 1024 or 1440px; no broken images.
- [ ] Reduced motion shows everything in its final state; browsers without `animation-timeline` support show all content.
- [ ] The page contains **no JavaScript**, and no Design 1 files were changed.
- [ ] Colour contrast passes AA (terracotta-deep for text and buttons, never plain terracotta for small text).

---

## 11. Claude Code working instructions

Same two-stage workflow as `design.md` §10.

### Stage 1: inspect and report (do not edit yet)
1. Read this document and `design.md` §6–7.
2. Check that the images in §7 exist, and look at `floor-plan-lg.jpg` to plan pin positions and room labels.
3. Explain the approach and confirm the two files to be created.
4. Flag unverified content. Stop and wait for approval.

### Stage 2: build after approval
1. Work only in `landing2.html`. No JS, and no changes to Design 1 files.
2. Follow §3–§9 exactly; ask before changing the palette, typography or section order.
3. Do not install dependencies, commit, push or deploy.
4. Test at 375, 768, 1024 and 1440px (headless Edge is fine), with reduced motion, and in a browser or mode without scroll-driven animation support.
5. Report: files created, what works, remaining placeholders, unverified facts, and how to preview.
6. **Update this `design2.md`** (status line, any decisions and the change log).

---

## Change log

| Date | Change |
|---|---|
| 7 Dec 2026 | Brief written. Direction "Warm Lifestyle / Family", HTML and CSS only (user decisions). |
| 7 Dec 2026 | Built as a single file, `landing2.html` (user asked to work in that file, so the CSS is embedded rather than in `assets/css/landing2.css`). Floor plan: the image is cropped to the unit (`.plan-crop`) so it stays readable on phones, with 10 calibrated pins (Lobby and A/C ledge not pinned) and tooltips opening below the pins. Form inputs have no `name` attributes, so even the URL carries no personal data. Overlays close via `#close` so the page doesn't jump. Checked at 375, 768 and 1440px in headless Edge. |
| 7 Dec 2026 | The logo (header and footer) now links to `index.html`, the design chooser page, instead of the top of the page. |
| 7 Dec 2026 | Room tour rebalanced: uniform card sizes, aligned to the content width; 3 × 3 grid on desktop, contained swipe strip on tablet and phone. |
