# Audiophile — E-commerce Website

A responsive e-commerce website for an audio equipment brand, built as a Frontend Mentor portfolio project.

## Project Overview

The goal of this project is to recreate the Audiophile e-commerce experience using the supplied Figma designs and design system.

The project focuses on responsive frontend development, reusable UI components, accessibility, visual accuracy, semantic HTML, maintainable CSS architecture and interactive interface elements.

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

See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for the implemented visual specification and design conventions.

## Current Development Status

**In development — Responsive homepage, all three product category pages and the first product-detail page (XX99 Mark II Headphones) have been implemented and visually verified.**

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

**Homepage and shared components**

- Responsive homepage composition.
- Reusable category navigation cards.
- Shared featured-product components.
- Shared Best Audio Gear section.
- Shared responsive footer.

**Headphones category page**

- Responsive category-page banner.
- XX99 Mark II, XX99 Mark I and XX59 product sections.
- Alternating desktop product layouts.
- Product-specific image sizing and responsive content layouts.
- Shared category navigation.
- Shared Best Audio Gear section.
- Shared responsive footer.

**Speakers category page**

- Responsive category-page banner.
- ZX9 and ZX7 product sections.
- Alternating desktop product layouts.
- Product-specific image sizing and responsive content layouts.
- Shared category navigation.
- Shared Best Audio Gear section.
- Shared responsive footer.

**Earphones category page**

- Responsive category-page banner.
- YX1 Wireless Earphones product section.
- Responsive product image positioning and sizing.
- Shared category navigation.
- Shared Best Audio Gear section.
- Shared responsive footer.

**XX99 Mark II product-detail page**

- Product overview, pricing and purchase controls.
- Responsive quantity selector and Add to Cart interface.
- Product features and included box contents.
- Three-image responsive product gallery.
- Related-product recommendation cards.
- Responsive category navigation.
- Shared Best Audio Gear section and footer.
- Dedicated component stylesheets and page-level layout stylesheet.

**Project-wide spacing refinement**

- Centralized shared and page-specific spacing tokens in `styles/global.css`.
- Established consistent desktop and tablet/mobile section spacing.
- Introduced fluid spacing for selected homepage featured sections.
- Separated page-level section spacing from component-internal spacing.
- Preserved design-specific responsive exceptions.
- Updated the homepage, category pages and product-detail page to use the shared spacing architecture.

**Testing and verification**

- Measurement-driven responsive testing against supplied Figma references at 375px, 768px and 1440px.
- Intermediate viewport debugging and fractional viewport-width testing.
- Product-detail verification at 1100px and 650px.
- Browser geometry inspection using `getBoundingClientRect()`.
- Computed-style inspection and visual regression checks.
- Keyboard focus indicators and navigation interaction states.

### Still in progress

- Additional product-detail pages.
- Shopping cart functionality and checkout flow.
- Broader accessibility review and cross-browser testing.
- Further responsive implementation and verification as additional pages are introduced.

## Architecture and Development Approach

The project uses a modular stylesheet structure that separates global design tokens, reusable components and page-specific composition.

### Stylesheet organization

- `styles/global.css` — global styles, reset, typography variables and shared spacing tokens.
- `styles/components/` — reusable interface components and component-level styles.
- `styles/pages/` — page-specific composition, layout and section spacing.

### Reusable components

Shared components are implemented once and reused across pages where appropriate.

Examples include:

- Site header and navigation.
- Buttons.
- Category navigation cards.
- Featured product sections.
- Product-detail components.
- Best Audio Gear section.
- Footer.

Product variations use modifier classes where their layouts or image dimensions differ, rather than duplicating entire component stylesheets.

### Page-level spacing architecture

The project uses a hybrid responsive spacing system.

**Fixed responsive spacing**

Major page-section boundaries use:

| Viewport range | Standard section gap |
|---|---:|
| Desktop: 1024px and above | 160px |
| Tablet and mobile: below 1024px | 120px |

The category-page first product section has a specific 64px mobile spacing exception below 600px.

**Fluid spacing**

Selected homepage featured-product sections use CSS `clamp()` values to interpolate spacing according to viewport width.

This preserves the intended design composition without forcing every section gap to scale fluidly.

**Spacing ownership**

- Global spacing values are defined in `styles/global.css`.
- Page stylesheets control spacing between major sections.
- Component stylesheets control internal component layout and dimensions.

This separation prevents shared components from introducing unintended page-level spacing.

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

## Documentation

- [docs/PROJECT_LOG.md](docs/PROJECT_LOG.md) — development milestones, technical decisions, measurements, debugging discoveries and lessons learned.
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — visual specification, colors, typography, buttons, form elements, implementation rules and spacing architecture.

## Project Structure

```text
Audiophile-Project/
│
├── assets/
│   ├── figma-source/
│   ├── images/
│   │   ├── responsive product gallery images
│   │   └── product recommendation images
│   └── shared SVG, icon and product artwork assets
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
│   │   ├── product-detail.css
│   │   ├── product-features.css
│   │   ├── product-purchase.css
│   │   └── footer.css
│   │
│   ├── pages/
│   │   ├── home.css
│   │   ├── category.css
│   │   └── product-detail.css
│   │
│   └── global.css
│
├── index.html
├── headphones.html
├── speakers.html
├── earphones.html
├── product-xx99-mark-two-headphones.html
│
└── README.md
```

## Running Locally

Clone the repository and open `index.html` in a browser, or use the VS Code Live Server extension.

## Author

Developed as a frontend development portfolio project.