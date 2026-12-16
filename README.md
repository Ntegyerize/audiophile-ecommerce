# Audiophile — E-commerce Website

A responsive e-commerce website for an audio equipment brand, built as a Frontend Mentor portfolio project.

## Project Overview

The goal of this project is to recreate the Audiophile e-commerce experience using the supplied Figma designs and design system.

The project focuses on responsive frontend development, reusable UI components, accessibility, visual accuracy, semantic HTML and interactive shopping functionality.

## Technologies

- HTML5
- CSS3
- JavaScript

## Design Reference

The project follows the supplied Audiophile Figma designs and design system.

The design system governs:

- Manrope typography.
- Brand colors and design tokens.
- Button variants and interaction states.
- Form elements.
- Responsive visual guidelines.

Figma is the source of truth for layout, composition, spacing, dimensions and asset placement.

## Current Development Status

**In development — Responsive homepage and all three category pages (Headphones, Speakers and Earphones) have been implemented and visually verified.**

### Completed milestones

- Figma design inspection and documentation of the supplied design system.
- Initial project structure and modular CSS architecture.
- Responsive header and homepage hero for desktop, tablet and mobile.
- Responsive hero artwork, SVG masks and fluid typography.
- Responsive product category cards for headphones, speakers and earphones.
- ZX9 Speaker featured-product section with responsive concentric circles and fluid positioning.
- ZX7 Speaker featured-product section with separate responsive background assets.
- YX1 Earphones section with responsive desktop, tablet and mobile compositions.
- Best Audio Gear section with responsive imagery and text composition.
- Responsive footer with desktop, tablet and mobile layouts.
- Accessible responsive desktop and mobile navigation, including native dialog behaviour, keyboard interaction and focus management.
- Completed Headphones category page, including:
  - Responsive category-page banner.
  - XX99 Mark II, XX99 Mark I and XX59 product sections.
  - Alternating desktop product layouts.
  - Product-specific image sizing and responsive content layouts.
  - Shared category navigation.
  - Shared Best Audio Gear section.
  - Shared responsive footer.
- Completed Speakers category page, including:
  - Responsive category-page banner.
  - ZX9 and ZX7 product sections.
  - Alternating desktop product layouts.
  - Product-specific image sizing and responsive content layouts.
  - Shared category navigation.
  - Shared Best Audio Gear section.
  - Shared responsive footer.
- Completed Earphones category page, including:
  - Responsive category-page banner.
  - YX1 Wireless Earphones product section.
  - Responsive product image positioning and sizing.
  - Shared category navigation.
  - Shared Best Audio Gear section.
  - Shared responsive footer.
- Reused shared components across the homepage, Headphones, Speakers and Earphones pages instead of maintaining separate copies.
- Measurement-driven responsive testing against supplied Figma references at 375px, 768px and 1440px.
- Intermediate viewport debugging and fractional viewport-width testing.
- Keyboard focus indicators and navigation interaction states.

### Still in progress

- Product detail pages.
- Shopping cart and checkout functionality.
- Broader accessibility review and cross-browser testing.

## Architecture and Development Approach

The project uses a modular stylesheet structure:

- `global.css` — global styles, reset and design tokens.
- `styles/components/` — reusable interface components and component-level styles.
- `styles/pages/` — page-specific composition and layout.

### Reusable components

Shared components are implemented once and reused across pages where appropriate.

Examples include:

- Site header and navigation.
- Buttons.
- Category navigation cards.
- Featured product sections.
- Best Audio Gear section.
- Footer.

Product variations use modifier classes where their layouts or image dimensions differ, rather than duplicating entire component stylesheets.

### Responsive implementation

The main Figma reference viewports are:

| Reference | Viewport |
|---|---:|
| Mobile | 375px |
| Tablet | 768px |
| Desktop | 1440px |

These are design reference widths, not prescribed CSS breakpoints. Responsive breakpoints are selected according to the available space and the requirements of each component.

The development workflow is measurement-driven:

1. Inspect the relevant Figma frame and component layers.
2. Record actual dimensions and positions.
3. Convert parent-relative and page-relative coordinates into CSS geometry.
4. Implement the required responsive compositions.
5. Verify browser geometry using `getBoundingClientRect()`.
6. Inspect computed styles and visual output at reference and intermediate widths.
7. Introduce fluid CSS interpolation where the design measurements support it.

The supplied design system remains authoritative for colors, typography and component states.

### Documentation

- `docs/PROJECT_LOG.md` — development milestones, technical decisions, measurements, debugging discoveries and lessons learned.
- `docs/DESIGN_SYSTEM.md` — visual specification, colors, typography, buttons, form elements and implementation rules.

## Project Structure

```text
Audiophile-Project/
│
├── assets/
│   ├── figma-source/
│   ├── audiophile-logo.svg
│   ├── icon-cart.svg
│   ├── icon-hamburger.svg
│   ├── icon-facebook.svg
│   ├── icon-twitter.svg
│   ├── icon-instagram.svg
│   │
│   ├── hero-desktop.png
│   ├── hero-tablet-mobile.png
│   ├── hero-mask-desktop.svg
│   ├── hero-mask-tablet.svg
│   ├── hero-mask-mobile.svg
│   │
│   ├── zx7-background-desktop.svg
│   ├── zx7-background-tablet.svg
│   ├── zx7-background-mobile.svg
│   │
│   ├── yx1-image-desktop.svg
│   ├── yx1-image-tablet.svg
│   ├── yx1-image-mobile.svg
│   ├── yx1-earphone.svg
│   │
│   ├── best-gear-image-desktop.svg
│   ├── best-gear-image-tablet.svg
│   ├── best-gear-image-mobile.svg
│   │
│   ├── xx99-mark-two-headphones.svg
│   ├── xx99-mark-one-headphones.svg
│   ├── xx59-headphones.svg
│   ├── zx9-speaker.svg
│   └── zx7-speaker.svg
│
├── docs/
│   ├── DESIGN_SYSTEM.md
│   └── PROJECT_LOG.md
│
├── scripts/
│   └── main.js
│
├── styles/
│   ├── components/
│   │   ├── buttons.css
│   │   ├── header.css
│   │   ├── category-cards.css
│   │   ├── category-page-banner.css
│   │   ├── category-product.css
│   │   ├── featured-zx9.css
│   │   ├── featured-zx7.css
│   │   ├── featured-yx1.css
│   │   ├── featured-best-gear.css
│   │   └── footer.css
│   │
│   ├── pages/
│   │   └── home.css
│   │
│   └── global.css
│
├── headphones.html
├── index.html
├── speakers.html
├── earphones.html
└── README.md
```

## Running Locally

Clone the repository and open `index.html` in a browser, or use the VS Code Live Server extension.
## Documentation

Development decisions, measurements and lessons learned are recorded in [`docs/PROJECT_LOG.md`](docs/PROJECT_LOG.md).

The visual specification is maintained in [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).
## Author
Developed as a frontend development portfolio project.