# Drashya — *Curated Perspectives. Unforgettable Journeys.*

A static, editorial-grade boutique travel agency website built purely with semantic HTML5, modular CSS3, and vanilla JavaScript—designed for a college web development showcase.

---

## Folder Structure

```text
drashya/
├── index.html          # Flagship 100svh hero, Bento Grid, Chronicles horizontal showcase, Featured trips
├── destinations.html   # Searchable, filterable & sortable catalog with URL query parameter support
├── package.html        # Dynamic single-trip view (?id=<slug>), gallery lightbox & sticky INR cost estimator
├── experiences.html    # Alternating editorial lookbook for themed travel styles
├── about.html          # Brand story, GSAP milestone counters, curator portraits & partner marquee
├── contact.html        # Bespoke trip planner form, live INR budget slider, confirmation modal & FAQs
├── css/
│   ├── tokens.css      # Palette, fluid clamp() typography, radii, glassmorphism & shadow tokens
│   ├── base.css        # Modern reset, accessibility focus styles, overflow-x: clip & media fallbacks
│   ├── layout.css      # Sticky glassmorphic navbar, mobile drawer & monumental obsidian footer
│   ├── components.css  # Pills, cards, glass search bar, <details> accordions, modals, toast & marquee
│   └── pages.css       # Page-specific grid compositions (Bento, Chronicles, Estimator, Lookbook)
├── js/
│   ├── data.js         # Centralized catalog of 9 curated packages + Chronicles, Testimonials & Curators
│   ├── animations.js   # GSAP 3 + ScrollTrigger + Lenis choreography with prefers-reduced-motion guard
│   └── main.js         # Shared chrome, filtering, URL hydration, live estimator, lightbox & form handlers
└── README.md           # Project overview and quick-start instructions
```

---

## Key Features Implemented

- **Zero Frameworks / Zero Build Pipeline:** Pure HTML, CSS, and non-module vanilla JS (`window.DRASHYA_DATA`) so every page works both by opening `index.html` directly or through a static local server.
- **Sticky & Overflow Discipline:** Uses `overflow-x: clip` rather than `hidden` on layout containers so `position: sticky` trip estimators and GSAP `ScrollTrigger` pins work without horizontal scrollbars.
- **Query-String Journeys:**
  - `index.html` Hero Search (`q`, `category`, `month`) → pre-applies filters on `destinations.html`.
  - `experiences.html` Lookbook CTAs → pre-filter `destinations.html?category=...`.
  - Clicking any destination card → opens `package.html?id=<slug>` (gracefully falling back to the flagship Ladakh expedition if opened directly).
- **Interactive Modules:**
  - Real-time INR Trip Cost Estimator (`Comfort 1x`, `Boutique 1.35x`, `Luxury 1.8x`, traveler stepper, 5% GST breakdown, and confirmation summary modal).
  - Full-screen Gallery Lightbox Modal with keyboard (`ArrowLeft`, `ArrowRight`, `Escape`) navigation.
  - Bespoke Trip Planner with live INR budget range slider, client-side validation, and inquiry dossier summary modal.
  - Reliable external photography with `loading="lazy"`, `aspect-ratio` containers, CSS gradient fallback wrappers, and `onerror` SVG resilience.

---

## How to Run Locally

1. **Direct File Open:** Double-click `index.html` in your file explorer to open immediately in Chrome, Edge, Firefox, or Safari.
2. **Static Dev Server (Recommended):**
   - **VS Code Live Server:** Open the `drashya/` folder in VS Code and click **Go Live**.
   - **Python 3:** Run `python -m http.server 8080` inside `drashya/` and visit `http://localhost:8080`.
   - **Node:** Run `npx serve .` inside `drashya/`.

---

## Customization Guide

- **Add or Edit Trips:** Update the `packages` array inside `js/data.js`. Add any slug `id` and it automatically appears across `destinations.html`, `package.html?id=<id>`, and the `contact.html` destination selector.
- **Adjust Theme Palette & Typography:** Edit custom properties at the top of `css/tokens.css` (`--bg-canvas`, `--accent-primary`, `--accent-secondary`, `--font-display`, etc.).
- **Customize Animations:** Tune GSAP reveal timings, parallax scrub depth, or breakpoint thresholds in `js/animations.js`.
