# Audiophile Development Journal

## Project Overview

- **Project:** Audiophile E-commerce Website
- **Source:** Frontend Mentor
- **Technologies:** HTML5, CSS3 and JavaScript
- **Status:** In development
- **Start date:** 17 November 2026

---

## Development Entry 01 – Project Foundation

### Objective

Establish the project structure, inspect the Figma design and prepare the development environment.

### Work completed

- Inspected the Audiophile Figma design.
- Identified desktop, tablet and mobile homepage frames.
- Examined the supplied design system.
- Established the initial HTML document.
- Loaded the Manrope font.
- Created a modular CSS folder structure.
- Added the initial responsive header markup and styling.
- Initialized the local Git repository.
- Created the initial README and project documentation files.

### Technical decisions

**CSS architecture**

Separate global styles, component styles and page-specific styles.

**Header layout**

Use CSS Grid for the main header arrangement and Flexbox for the horizontal navigation links.

**Responsive design**

Use a desktop navigation layout and switch to a hamburger navigation layout on smaller screens, following the supplied Figma references.

**Design consistency**

Use the supplied design system as the authority for colors, typography and component states.

### Lessons learned

- Difference between Flexbox and CSS Grid.
- Why equal spacing does not necessarily produce true horizontal centering.
- How a centered maximum-width container works.
- How responsive navigation changes between desktop and mobile.
- How Git staging and whitespace checks work.

### Outstanding work

- Verify the header visually against Figma at all three reference widths.
- Implement the mobile navigation interaction.
- Complete the homepage sections.
- Implement shopping cart functionality.
- Test accessibility and responsive behavior.

### Next milestone

Finish and validate the responsive header, then implement the mobile navigation menu.

---

## Development Entry 02 – Responsive Homepage Hero and Header Refinement

**Date:** 20 November 2026
**Milestone:** Homepage hero composition and responsive header divider completed.

### Objective

Recreate the Audiophile homepage hero across desktop, tablet and mobile reference layouts, then make the transitions between those layouts deliberate and robust at intermediate viewport widths.

### Design references used

The supplied Figma homepage references were treated as composition targets:

- Desktop: 1440px viewport; hero background is 729px high.
- Tablet: 768px viewport; hero background is 729px high.
- Mobile: 375px viewport; hero background is 600px high.

Figma remained the source of truth for composition, image placement, spacing and dimensions. The written design system remained authoritative for colors, typography and component states.

### Work completed

- Replaced the original tiny placeholder hero images with the supplied high-resolution Figma artwork.
- Implemented separate desktop, tablet and mobile artwork layers so each composition can use its corresponding SVG mask.
- Recreated the desktop artwork placement using viewport-relative geometry.
- Implemented the centered tablet artwork composition and the mobile artwork composition.
- Centered the hero content at the artwork composition breakpoint.
- Made the hero heading fluid between the mobile and desktop typography sizes using `clamp()`.
- Used a maximum-width container with side gutters so hero content can shrink when the viewport becomes narrower.
- Made the hero content's vertical top spacing fluid between the tablet and mobile reference values.
- Interpolated the tablet-to-mobile artwork dimensions, position and mask alignment while preserving the image's proportions.
- Made the hero/background height and mask height adapt between the tablet and mobile reference heights.
- Refined the header divider so it follows the content frame on desktop and tablet, while spanning the full viewport on mobile.
- Kept the navigation breakpoint separate from the hero artwork breakpoint because navigation fit and image composition are different layout concerns.

### Responsive art-direction decision

An initial attempt used fluid interpolation to move and resize the desktop artwork gradually into the tablet composition. That produced intermediate positions that did not represent a deliberate design at widths such as 900px. A crossfade was also explored, but it did not solve the underlying composition and geometry mismatch by itself.

The final approach is based on available space:

1. Preserve the right-aligned desktop artwork while the desktop composition has enough horizontal clearance.
2. At the selected 1072px hero breakpoint, switch immediately to the centered composition.
3. Use the tablet reference artwork size (approximately 768.215 × 960px) as the centered composition size from 1072px down to 768px. The image remains centered; it does not gradually migrate horizontally.
4. Below 768px, use the tested fluid tablet-to-mobile geometry so the centered artwork scales down towards the mobile reference composition.
5. Use the mobile artwork mask/composition at the mobile art-direction breakpoint.

The 1072px hero breakpoint was chosen from measured desktop clearance. At that width, the desktop artwork's left edge and the hero text container's right edge leave approximately 32px of space. The measurements were:

| Viewport | Gap between hero text and desktop artwork |
|---:|---:|
| 1100px | 43.67px |
| 1080px | 35.20px |
| 1072px | 31.81px |
| 1050px | 22.50px |
| 1024px | 11.49px |

This made 1072px a reasoned composition breakpoint rather than an arbitrary tablet label. The header/navigation breakpoint remains 1023px, and the mobile composition breakpoint remains 599px. These breakpoints serve different purposes and are not required to be identical.

### Measured responsive behavior

**Centered artwork from 1072px to 768px**

The centered tablet artwork was kept at approximately 768.215px wide and 960px high. Its horizontal position changes only to remain centered in the viewport:

| Viewport | Image left | Image width | Image height |
|---:|---:|---:|---:|
| 1072px | 151.40px | 768.21px | 960px |
| 1024px | 127.40px | 768.21px | 960px |
| 900px | 65.40px | 768.21px | 960px |
| 768px | -0.60px | 768.21px | 960px |

The image's document top was verified at approximately -37px, matching the tablet reference position. Negative `getBoundingClientRect().top` values during testing were interpreted relative to the scroll position, not as incorrect document positioning.

**Tablet-to-mobile scaling**

The artwork was measured at several widths to verify gradual scaling and positioning:

| Viewport | Image left | Image top | Image width | Image height |
|---:|---:|---:|---:|---:|
| 768px | -0.60px | -36.99px | 768.21px | 960px |
| 700px | -18.06px | -28.10px | 735.29px | 918.89px |
| 600px | -43.72px | -15.04px | 686.88px | 858.44px |
| 480px | -74.52px | 0.61px | 628.78px | 785.91px |
| 375px | -101.39px | 14.28px | 578.11px | 722.64px |

The artwork retained its approximately 4:5 aspect ratio. Mask positioning was also adjusted to follow the interpolated artwork geometry.

**Hero background height**

The background height was made fluid between the 375px mobile reference (600px high) and the 768px tablet reference (729px high). At 600px and 598px viewports, for example, the measured heights were approximately 673.85px and 673.20px respectively, avoiding the previous 129px jump at the mobile composition breakpoint.

**Hero content**

- The hero content uses a maximum width of 379px and 24px side gutters where space is limited.
- The description is constrained to a maximum width of 349px.
- The hero content switches to centered alignment at the 1072px artwork composition breakpoint.
- The heading uses `clamp()` to scale between the mobile and desktop reference sizes. Browser measurements confirmed approximately 36px at 375px, 53.42px at 717px and the 56px maximum at 960px.
- The content top spacing scales between the tablet and mobile reference values (102px and 108px).
- Text wrapping is left to normal document flow rather than positioning each text element independently.

**Header divider**

The divider follows the header content width on desktop and tablet, and spans the full viewport on mobile. The measured target widths are approximately 1110px on desktop, 689px on tablet and 100% on mobile.

### Important debugging discoveries

- `window.innerWidth` can differ slightly from the computed CSS viewport width in the browser's responsive device emulation. For example, the window could report 599px while the CSS width was 599.333px, meaning `(max-width: 599px)` correctly remained false. `getComputedStyle(document.documentElement).width` and `matchMedia()` were used to verify the actual media-query state.
- `getBoundingClientRect()` reports coordinates relative to the visible viewport. To calculate a document-relative vertical position, add `window.scrollY` to the returned `top` value.
- A `translateX(-50%)` transform offsets an element by half of its own width. Combined with `left: 50%`, it centers the element; it does not by itself resize the image.
- `clamp()` is appropriate when a property should interpolate between bounds. `min()` is useful for maximum-width containers with fixed gutters. Not every responsive property needs a fluid formula.
- A visually smooth resize is not automatically a good responsive design. Intermediate widths should have deliberate compositions, not merely be halfway between two reference designs.
- Different responsive concerns can have different breakpoints: hero art direction, navigation collapse and mobile artwork composition are separate decisions.

### Lessons learned

- Measure the actual available space before selecting a breakpoint.
- Preserve an established composition while it has sufficient room; change art direction when it no longer fits.
- Once a new composition is selected, scale within that composition rather than gradually migrating it across the page.
- Keep image proportions intact and align SVG mask geometry with the image and clipping region.
- Validate both the measured CSS geometry and the visual result at reference and intermediate widths.
- Diagnose the real cause of a visual jump before adding animation or more overrides.

### Outstanding work

- Implement and test the mobile navigation interaction.
- Continue building the remaining homepage sections.
- Test the completed hero at additional narrow and intermediate widths, including 320px, and review text contrast over the artwork.
- Perform an accessibility pass, including keyboard navigation, reduced-motion behavior and semantic structure.
- Continue with the remaining product, cart and checkout functionality.

### Next milestone

Build the homepage category/product sections while preserving the established design system and responsive composition principles.

---

## Development Entry 03 - Responsive Homepage Product Sections

**Date:** 25 November 2026

**Milestone:** Responsive homepage category cards and featured-product sections implemented and measured against Figma.

### Objective

Continue the homepage implementation after completing the responsive hero.

The objective was to recreate the product category cards and three featured-product sections (ZX9, ZX7 and YX1) across desktop, tablet and mobile layouts.

The implementation continued the established measurement-driven approach: inspect the actual Figma layer dimensions, translate them into CSS geometry, and verify the result in the browser.

### Design references and principles

The supplied Figma designs remained the source of truth for:

- Section and card dimensions.
- Image dimensions and placement.
- Text-container positioning.
- Responsive layout changes.
- Section spacing.
- Background-image composition.
- Border radii and other visual properties.

The design system continued to govern typography, colors and component states.

### Work completed

#### 1. Responsive product category cards

Implemented three category cards:

- Headphones
- Speakers
- Earphones

The cards use a three-column grid on desktop and tablet and switch to a single-column layout on mobile.

The implementation uses the supplied product images from `assets/figma-source/`.

The product images have individual dimensions for each category and responsive reference size.

Measured section spacing:

| Reference | Space above category section |
|---|---:|
| Desktop | 120px |
| Tablet | 89px |
| Mobile | 83px |

The mobile layout uses a single column and retains the reference card dimensions and spacing.

#### 2. ZX9 Speaker feature

Implemented the large orange ZX9 featured-product panel.

Panel dimensions:

| Reference | Width | Height |
|---|---:|---:|
| Desktop | 1110px | 560px |
| Tablet | 689px | 720px |
| Mobile | 327px | 600px |

The desktop composition uses a speaker image on the left and product content on the right.

Tablet and mobile switch to a centered vertical composition, with the speaker above the product information.

Verified desktop product-image geometry:

- Position: X 117.49px, Y 96px relative to the panel.
- Dimensions: approximately 410.23 × 493px.

Verified tablet geometry:

- Speaker: approximately 197.21 × 237px, positioned at X 247px, Y 52px.
- Content: 349 × 303px, positioned at X 171px, Y 353px.

Verified mobile geometry:

- Speaker: 172.25 × 207px, positioned at X 77.48px, Y 55px.
- Content begins at approximately X 23px, Y 294px.

The desktop and tablet references use three concentric circles with diameters of 472px, 542px and 944px.

The mobile reference also uses three circles, with diameters of 279px, 320px and 558px.

The circles share a common center in each composition. Their sizes and positioning were made responsive using CSS custom properties, `clamp()` and calculated values.

The content typography and section spacing were also made fluid between the supplied reference sizes.

Measured spacing above the ZX9 panel:

| Reference | Gap |
|---|---:|
| Desktop | 162px |
| Tablet | 94px |
| Mobile | 52px |

#### 3. ZX7 Speaker feature

Implemented the ZX7 featured-product panel using separate exported background assets for desktop, tablet and mobile.

Panel dimensions:

| Reference | Width | Height |
|---|---:|---:|
| Desktop | 1110px | 320px |
| Tablet | 689px | 320px |
| Mobile | 327px | 320px |

The product content uses a consistent 204 × 118px container in all three references.

Relative content positions:

| Reference | Left | Top |
|---|---:|---:|
| Desktop | 95px | 101px |
| Tablet | 62px | 101px |
| Mobile | 24px | 101px |

The heading is Manrope Bold, 28px, with 2px letter spacing. It remains on one line.

The See Product button measures 160 × 48px. Its top position is 70px inside the content container, leaving 32px between the heading frame and button frame.

The section uses an 8px border radius.

Measured spacing above the ZX7 panel:

| Reference | Gap |
|---|---:|
| Desktop | 48px |
| Tablet | 32px |
| Mobile | 24px |

An incorrect desktop background selection on tablet was diagnosed using `getComputedStyle()`. The tablet-specific SVG was then selected and its rendering set to `100% 100%` to preserve the exported composition.

#### 4. YX1 Earphones feature

Implemented the YX1 section using separate image exports for desktop, tablet and mobile.

Desktop layout:

- Outer container: 1110 × 320px.
- Two cards: 540 × 320px each.
- Horizontal gap: 30px.

Tablet layout:

- Outer container: 689 × 320px.
- Two cards: 339 × 320px each.
- Horizontal gap: 11px.

Mobile layout:

- Outer container: 327 × 424px.
- Two vertically stacked cards: 327 × 200px each.
- Vertical gap: 24px.

The image and content cards remain separate elements, allowing their layout and background images to change independently.

The content card uses:

- Background: `#F1F1F1`.
- Border radius: 8px.

The image card also uses an 8px border radius to maintain consistency.

The content inner frame measures 247 × 118px at all three reference sizes.

Relative content positions:

| Reference | Left | Top |
|---|---:|---:|
| Desktop | 95px | 101px |
| Tablet | 41px | 101px |
| Mobile | 24px | 41px |

The three exported image assets were verified in the browser. Their intrinsic dimensions match the corresponding card dimensions:

- Desktop: 540 × 320px.
- Tablet: 339 × 320px.
- Mobile: 327 × 200px.

The browser's computed background-image property was inspected at all three viewport sizes to confirm that the correct responsive asset was selected.

### Technical decisions

**Separate component stylesheets**

Each major homepage component has its own stylesheet:

- `category-cards.css`
- `featured-zx9.css`
- `featured-zx7.css`
- `featured-yx1.css`

This keeps homepage components easier to inspect and maintain.

**Responsive image art direction**

Separate exported images are used where the Figma design supplies different compositions for desktop, tablet and mobile.

The responsive asset is selected through CSS media queries rather than attempting to force one image crop to fit every layout.

**Coordinate conversion**

Figma positions were converted into parent-relative CSS positions by subtracting the parent frame's X and Y coordinates from the child layer coordinates.

**Fluid responsiveness**

`clamp()`, `calc()` and CSS custom properties were used for properties that needed to interpolate between verified reference measurements.

Fixed dimensions were retained when the design required consistent sizes, such as the ZX7 heading and CTA button.

**Semantic structure**

The sections use semantic HTML elements, headings and links. Decorative imagery is kept separate from content where appropriate.

### Testing and verification

Browser measurements were collected using:

- `getBoundingClientRect()`
- `getComputedStyle()`
- `window.innerWidth`
- `matchMedia()`

The implementation was tested at the main Figma reference viewports:

| Viewport | Reference |
|---:|---|
| 1440px | Desktop |
| 768px | Tablet |
| 375px | Mobile |

Additional intermediate viewport checks were used to inspect responsive transitions.

Measured geometry was compared with Figma values for section dimensions, card dimensions, image placement, content placement and spacing.

Fractional browser values, such as a mobile width of approximately 327.33px, were recognized as consequences of fractional viewport dimensions rather than layout errors.

### Important debugging discoveries

- A responsive image can be correctly exported but the wrong asset can still be selected by CSS. Inspecting the computed `background-image` reveals the actual loaded asset.
- `background-size: cover` can enlarge and crop an image when its aspect ratio differs from the container. The intended rendering should be checked against the exported asset dimensions.
- A CSS media query can be overridden by a later rule in the same stylesheet. Inspecting computed styles helps identify the winning declaration.
- `border-radius` must be placed in the base component selector when it is intended to apply at every viewport size.
- `getBoundingClientRect()` reports viewport-relative coordinates. Subtracting the parent element's rectangle gives the child position relative to its parent.
- The measured gap between two element boxes is different from the visible space between glyphs. Font line-box metrics affect perceived spacing.
- A text element that must remain on one line needs an explicit `white-space: nowrap` rule when normal wrapping would occur.
- A visually correct page requires both geometric verification and visual comparison. Matching element coordinates does not automatically guarantee matching image composition.

### Lessons learned

- Inspect the actual Figma layers before deciding on HTML structure or CSS positioning.
- Convert page coordinates into parent-relative coordinates before implementing component layouts.
- Keep independently responsive visual assets separate.
- Use computed browser styles to diagnose which assets and declarations are actually active.
- Preserve measured dimensions instead of changing correct geometry to compensate for visual differences caused by font rendering or image cropping.
- Introduce fluid interpolation only where the measured reference values support it.
- Keep component styles in the stylesheet belonging to that component.
- Verify the layout at reference sizes and intermediate widths before considering a section complete.

### Outstanding work

- Implement the mobile navigation interaction.
- Complete the remaining homepage content and footer.
- Continue with product category browsing and product detail pages.
- Implement the shopping cart and checkout experience.
- Review accessibility, keyboard navigation and reduced-motion behavior.
- Perform additional responsive and cross-browser testing.

### Next milestone
Continue the remaining homepage content, then begin the product browsing and detail-page implementation.


---

## Development Entry 04 – Responsive Best Audio Gear and Footer

**Date:** 27 November 2026

**Milestone:** Responsive homepage content and footer implementation completed.

### Objective

Complete the remaining homepage composition by implementing the Best Audio Gear section and responsive footer.

The implementation continued the measurement-driven approach established in previous milestones, using Figma as the source of truth for layout, dimensions, typography and composition.

### Work completed

#### 1. Best Audio Gear section

Implemented the final informational section of the homepage.

The section includes:
- A heading with the word "best" highlighted using the primary brand color.
- Supporting descriptive content.
- Separate desktop, tablet and mobile image assets.

The responsive layout uses a two-column composition on desktop and a vertically arranged composition on tablet and mobile.

The section spacing above the content was measured from the YX1 section:

| Reference | Spacing above Best Audio Gear |
|---|---:|
| Desktop | 200px |
| Tablet | 96px |
| Mobile | 120px |

The section uses fluid grid dimensions where the composition needs to adapt between reference widths, while retaining the supplied Figma dimensions at the reference viewports.

#### 2. Responsive footer

Implemented a semantic footer with:
- Audiophile logo.
- Footer navigation.
- Brand description.
- Copyright information.
- Facebook, Twitter and Instagram links.
- Decorative orange accent bar.

The footer uses a dedicated `footer.css` component stylesheet.

The same HTML structure is rearranged using CSS Flexbox and responsive media queries.

Verified footer dimensions:

| Reference | Footer width | Footer height |
|---|---:|---:|
| Desktop | 1440px | 365px |
| Tablet | 768px | 400px |
| Mobile | 375px | 654px |

**Desktop layout**

- Content container: 1110px wide.
- Horizontal layout for logo and navigation.
- Description frame: 540 × 100px.
- Social links: 104 × 24px.
- Footer content aligned to the 165px desktop page margin.

**Tablet layout**

- Content container: 689px wide.
- Logo positioned above navigation.
- Description frame: 689 × 75px.
- Copyright and social links share the bottom row.
- Navigation letter spacing refined to 1.85px, producing a measured width of 428.875px against the 429px Figma target.

**Mobile layout**

- Content container: approximately 327px wide.
- Centered logo and accent bar.
- Vertically stacked navigation links.
- Description frame: 327 × 150px.
- Copyright frame: 258 × 25px.
- Social links: 104 × 24px.

The social links use 24px icons with 16px gaps.

#### 3. Section spacing and footer positioning

The distance between the Best Audio Gear section and footer was verified against the Figma page coordinates.

| Reference | Best Audio Gear to footer |
|---|---:|
| Desktop | 200px |
| Tablet | 96px |
| Mobile | 120px |

These values are maintained as layout-specific spacing rather than forced into one fluid interpolation.

#### 4. Interactive states

Added brand-colour hover styling to the footer navigation and social links, with a 150ms transition.

The header navigation also uses the Audiophile orange accent for hover and keyboard focus states.

The footer logo uses the existing `audiophile-logo.svg` asset. Its natural dimensions were verified in the browser at 143 × 25px.

### Responsive debugging: 360px viewport

A narrow mobile test revealed that the `.home-top` wrapper was restricting the homepage to 600px.

The underlying issue was a gap in the fluid artwork media query:

- Mobile layout applied at widths up to 599px.
- Fluid tablet-to-mobile layout started at 375px.
- Therefore, widths from 320px to 374px did not receive the fluid wrapper-height behavior.

The fluid media-query range was extended to include narrower mobile widths.

After the adjustment, browser measurements at 360px confirmed:

| Element | Document Y |
|---|---:|
| Home wrapper height | 3773px |
| Categories | 600px |
| Best Audio Gear | 2835px |
| Footer | 3773px |

The spacing between Best Audio Gear content and the footer remained 120px.

This demonstrated the importance of testing intermediate and narrow widths, rather than validating only the three primary Figma reference sizes.

### Testing and verification

The footer geometry was measured using `getBoundingClientRect()` and compared with the supplied Figma positions.

Reference viewports:

- Desktop: 1440px.
- Tablet: 768px.
- Mobile: 375px.

Additional narrow-screen testing was performed at 360px.

The implementation was checked for:
- Correct footer dimensions.
- Logo and social icon positioning.
- Navigation dimensions.
- Description and copyright placement.
- Section spacing.
- Document flow and footer positioning.
- Responsive wrapper height.

### Technical decisions

**Component isolation**

The Best Audio Gear and footer styles are maintained in separate component stylesheets.

**Normal document flow**

Primary footer content uses normal document flow. Absolute positioning is reserved for elements such as the desktop social-links group, where the Figma composition requires independent placement.

**Fluid versus breakpoint-based spacing**

Fluid values are used where dimensions should adapt gradually. Breakpoint-specific values are retained when the Figma design intentionally changes its composition or spacing.

**Responsive wrapper behavior**

The hero artwork maintains its own clipping region instead of relying on the entire homepage wrapper to clip overflowing content.

### Lessons learned

- A footer can match its internal Figma geometry and still be incorrectly positioned relative to the preceding section.
- `getBoundingClientRect()` reports viewport-relative coordinates; adding `window.scrollY` gives document-relative vertical coordinates.
- Responsive media queries must cover the full intended viewport range. A small gap between ranges can produce major layout failures.
- A wrapper around the entire homepage should not have a fixed mobile height when it contains all homepage sections.
- Fluid CSS should preserve reference measurements while adapting to intermediate widths.
- Hover and focus states should provide consistent interaction feedback across navigation and social links.
- Browser geometry checks are useful for identifying layout problems that are difficult to diagnose visually.

### Outstanding work

- Implement the mobile navigation interaction.
- Build product category browsing pages.
- Build product detail pages.
- Implement shopping cart and checkout functionality.
- Complete accessibility and keyboard-navigation review.
- Perform additional cross-browser and responsive visual testing.

### Next milestone

Begin implementing the product browsing experience, starting with the category pages and reusable product listing components.

## Development Entry 05 – Accessible Responsive Navigation

**Date:** 11 December 2026

**Milestone:** Responsive desktop and mobile navigation implementation completed and keyboard interactions verified.

### Objective

Replace the original responsive navigation structure with a more accessible navigation architecture that provides appropriate desktop and mobile experiences.

The implementation introduces a native HTML `<dialog>` for mobile navigation and JavaScript to manage its application state and responsive behaviour.

### Work completed

#### 1. Navigation architecture

- Separated desktop navigation from mobile navigation.
- Introduced a native `<dialog>` element for the mobile navigation overlay.
- Added a dedicated close button inside the dialog.
- Added accessible names and navigation landmarks.
- Added `aria-expanded` and `aria-controls` to the hamburger button.
- Reused the existing category-card component styles for the mobile navigation cards through a modifier class.

#### 2. JavaScript navigation behaviour

Implemented `scripts/main.js` with the following responsibilities:

- Manage the mobile navigation's open and closed state.
- Open the native dialog using `showModal()`.
- Close the dialog through the dedicated close button.
- Synchronize `aria-expanded` and the hamburger button's accessible label with the navigation state.
- Apply and remove scroll-lock classes on the document and body.
- Listen for the native dialog `close` event to synchronize application state.
- Detect transitions to the desktop breakpoint using `matchMedia()`.

#### 3. Keyboard and focus management

The implementation uses native dialog behaviour to manage modal interaction.

- The close button receives initial focus when the dialog opens.
- Keyboard focus remains within the modal while it is open.
- Escape closes the dialog through native browser behaviour.
- Focus returns to the hamburger button when the dialog closes normally.
- When the viewport changes to desktop while the dialog is open, the dialog closes and focus moves to the corresponding desktop navigation link, or the first desktop link when no matching mobile link is focused.

Visible keyboard focus indicators were implemented using the project's primary hover colour.

#### 4. Responsive navigation styling

- Desktop navigation remains visible at widths of 1024px and above.
- Mobile navigation is displayed through the native dialog below the 90px header.
- The dialog supports vertical scrolling and contains overscroll behaviour.
- The hamburger control and close button use consistent focus styling.
- Mobile navigation links use a visible 3px focus outline with the primary hover colour.

### Technical decisions

**Native dialog instead of a custom modal**

The native `<dialog>` element was selected because the mobile navigation behaves as a modal overlay.

Using `showModal()` provides browser-managed modal behaviour, including background inertness, Escape handling and focus containment.

**Separate navigation landmarks**

Desktop and mobile navigation use separate navigation elements. This keeps the navigation structure explicit rather than placing the mobile dialog inside the desktop navigation landmark.

**Centralized state management**

The `setMenuOpen()` function synchronizes JavaScript state, ARIA attributes and scroll-lock classes.

The native dialog's `close` event is used to handle state cleanup regardless of how the dialog closes.

**Responsive focus transfer**

The desktop breakpoint handler ensures that closing the mobile navigation during a responsive transition does not leave keyboard focus on a hidden mobile control.

### Testing and verification

The following interactions were verified:

- Opening the mobile navigation.
- Initial focus on the close button.
- Keyboard navigation through mobile category links.
- Visible focus indicators on the hamburger, logo, cart, close button and mobile navigation links.
- Closing the dialog using Escape.
- Closing the dialog using the close button.
- Focus restoration to the hamburger.
- Correct `aria-expanded` and accessible-label updates.
- Restoration of background scrolling.
- Transition from mobile navigation to desktop navigation with appropriate focus placement.

### Lessons learned

- Native browser capabilities can eliminate the need to implement and maintain custom interaction logic.
- A dialog's visual appearance and its accessibility behaviour are separate concerns.
- Application state must remain synchronized with native browser events.
- Responsive transitions can affect keyboard focus just as they affect visual layout.
- Computed styles and forced pseudo-classes are useful when investigating missing keyboard focus indicators.
- A matching CSS selector does not guarantee a valid declaration; custom property references must also be verified.
- Accessibility testing should include actual keyboard interaction, not just visual inspection.

### Outstanding work

- Product category browsing pages.
- Product detail pages.
- Shopping cart functionality.
- Checkout experience.
- Broader accessibility and cross-browser testing.

---

## Development Entry 06 — Responsive Headphones Category Page

**Date:** 15 December 2026

**Milestone:** Headphones category page completed, visually tested and approved across mobile, tablet and desktop reference viewports.

### Objective

Implement the Audiophile Headphones category page using the supplied Figma designs, while reusing the existing site components and maintaining the modular CSS architecture.

The page includes the shared site header, category banner, three featured headphone products, category navigation, Best Audio Gear section and footer.

### Work completed

#### 1. Category page banner

Implemented a dedicated `category-page-banner.css` component stylesheet.

The banner reuses the existing site header and maintains the dark background and centered page title.

The combined header and banner dimensions were verified against Figma:

| Reference | Combined height |
|---|---:|
| Desktop — 1440px | 336px |
| Tablet — 768px | 336px |
| Mobile — 375px | 192px |

The typography changes between mobile and larger reference layouts in accordance with the supplied design.

#### 2. Reusable featured product component

Created a reusable `.category-product` component in `category-product.css`.

The component supports:
- Product image cards.
- Eyebrow labels where required.
- Product headlines.
- Product descriptions.
- Shared CTA button styling.
- Alternating desktop layouts.
- Product-specific image dimensions.
- Responsive mobile, tablet and desktop compositions.

Product variations are handled with modifier classes rather than separate copies of the same component structure.

#### 3. XX99 Mark II Headphones

Implemented the first featured product using the supplied SVG asset.

The desktop composition places the image on the left and content on the right. Tablet and mobile use a vertically stacked layout.

Verified section dimensions:

| Reference | Section dimensions |
|---|---:|
| Desktop | 1110 × 560px |
| Tablet | 689 × 706px |
| Mobile | 327 × 724px |

Product image dimensions:

| Reference | Image dimensions |
|---|---:|
| Desktop | 349.24 × 386px |
| Tablet | 220 × 243px |
| Mobile | 220 × 243px |

The content includes the NEW PRODUCT eyebrow, two-line headline, product description and shared See Product button.

#### 4. XX99 Mark I Headphones

Implemented the second product with the same underlying component structure.

The desktop composition is reversed: content on the left and image on the right. Mobile and tablet retain the image-above-content arrangement.

A product-specific modifier controls the reversed desktop layout and the absence of the eyebrow.

Verified section dimensions:

| Reference | Section dimensions |
|---|---:|
| Desktop | 1110 × 560px |
| Tablet | 689 × 671px |
| Mobile | 327 × 681px |

Product image dimensions:

| Reference | Image dimensions |
|---|---:|
| Desktop | 296 × 385px |
| Tablet | 220 × 243px |
| Mobile | 172.89 × 225px |

The tablet content frame is 572 × 267px, while the desktop content frame is 445 × 308px.

#### 5. XX59 Headphones

Implemented the third product using the same reusable component.

The desktop layout returns to the default arrangement, with the image on the left and content on the right.

The headline is intentionally split into two lines, with XX59 on the first line and Headphones on the second.

Verified section dimensions:

| Reference | Section dimensions |
|---|---:|
| Desktop | 1110 × 560px |
| Tablet | 689 × 671px |
| Mobile | 327 × 681px |

Product image dimensions:

| Reference | Image dimensions |
|---|---:|
| Desktop | 372.98 × 389px |
| Tablet | 215.74 × 225px |
| Mobile | 215.74 × 225px |

The desktop image card uses its product-specific vertical image alignment rather than inheriting the Mark II image offset.

#### 6. Shared category navigation

Reused the existing homepage category navigation component.

Renamed the homepage-specific outer wrapper classes to make the component reusable:

- `.home-categories` became `.category-navigation`.
- `.home-categories__container` became `.category-navigation__container`.

The existing category grid and individual category-card classes were retained.

The component continues to provide the Headphones, Speakers and Earphones navigation cards and their corresponding destinations.

No separate category-card stylesheet or duplicate implementation was introduced for the Headphones page.

#### 7. Shared Best Audio Gear section

Reused the existing Best Audio Gear component.

Renamed the homepage-specific class prefix:

- `.home-best-gear` became `.best-gear`.
- `.home-best-gear__container` became `.best-gear__container`.
- `.home-best-gear__content` became `.best-gear__content`.
- `.home-best-gear__title` became `.best-gear__title`.
- `.home-best-gear__description` became `.best-gear__description`.
- `.home-best-gear__picture` became `.best-gear__picture`.

The existing responsive layout, typography and desktop, tablet and mobile image assets were reused.

#### 8. Shared footer

Reused the existing semantic footer markup and `footer.css` stylesheet.

The footer maintains its existing desktop, tablet and mobile arrangements.

The footer navigation destinations were updated to point to the actual Home, Headphones, Speakers and Earphones category pages, with Headphones marked as the current page.

### Responsive testing and verification

The page was visually inspected and approved at all three supplied Figma reference widths:

| Viewport | Reference |
|---:|---|
| 1440px | Desktop |
| 768px | Tablet |
| 375px | Mobile |

Product section positions were also compared with the supplied Figma page coordinates.

| Product | Desktop Y | Tablet Y | Mobile Y |
|---|---:|---:|---:|
| XX99 Mark II | 496px | 456px | 256px |
| XX99 Mark I | 1216px | 1282px | 1100px |
| XX59 | 1936px | 2073px | 1901px |

Browser geometry was inspected using `getBoundingClientRect()` and computed styles. Visual inspection was used alongside numerical measurements to evaluate image composition, text wrapping and overall layout fidelity.

### Technical decisions

**Component reuse**

Existing homepage components were reused instead of creating separate copies for the category page.

**Modifier-based product variations**

The product component uses modifiers for layout and product-specific image requirements. Shared typography, buttons and content structure remain centralized.

**Image sizing**

Product images use their individual Figma dimensions. Identical image-card dimensions do not imply identical product artwork dimensions.

**Responsive layout**

The featured product sections use Flexbox to switch between stacked mobile/tablet layouts and alternating desktop layouts.

**Shared design authority**

The supplied design system continues to govern colors, typography and component states. Figma remains authoritative for composition, dimensions, spacing and image placement.

### Important debugging discoveries

- More specific product modifier selectors can override general component rules at larger breakpoints. Explicit responsive overrides are required when a product-specific property changes between mobile, tablet and desktop.
- The absence of an eyebrow changes the required content-frame height and spacing. It should not be handled by retaining unused space from a different product variation.
- SVG intrinsic dimensions and Figma display dimensions can differ. The rendered dimensions must be inspected and matched to the design rather than assumed from the SVG viewBox.
- Reversing the desktop product layout does not require changing the mobile and tablet markup order.
- Shared components should use generic class names rather than names tied to the page where they were originally implemented.
- A shared stylesheet should be loaded by every page that uses its component.
- Visual approval should follow both browser measurement checks and inspection of the actual rendered page.

### Lessons learned

- Reuse reduces duplicated CSS and makes future pages easier to maintain.
- Product-specific differences belong in explicit modifiers rather than duplicated component structures.
- Responsive overrides must account for selector specificity.
- The intrinsic size of an asset is not automatically its correct displayed size.
- A consistent design system does not mean every product image has identical dimensions.
- Documentation should record actual implementation decisions and verified measurements so future work can build on them.

### Outstanding work

- Speakers category page.
- Earphones category page.
- Product detail pages.
- Shopping cart and checkout functionality.
- Broader accessibility and cross-browser review.

---

## Development Entry 07 – Responsive Speakers Category Page

**Date:** 15 December 2026

### Objective

Implement the Speakers category page using the supplied Figma designs while reusing the responsive category-page architecture established during the Headphones implementation.

The page features two products:

- ZX9 Speaker.
- ZX7 Speaker.

The implementation retains the shared site header, navigation, category navigation, Best Audio Gear section and footer.

### Work completed

#### 1. Speakers category page structure

Created `speakers.html` using the established category-page structure.

Implemented the responsive category-page banner with the title `Speakers`.

Added the two product sections:

- ZX9 Speaker, including its new-product eyebrow.
- ZX7 Speaker, without a new-product eyebrow.

Removed the unused third product section inherited from the Headphones page template.

Updated the page navigation to identify Speakers as the current page in:

- Desktop navigation.
- Mobile navigation.
- Footer navigation.

The category navigation cards remain normal shopping links rather than being marked as the current page.

#### 2. ZX9 Speaker product section

Implemented the ZX9 product section using:

- `assets/zx9-speaker.svg`
- `.category-product`
- `.category-product--zx9`

The section includes the product image, new-product eyebrow, two-line product heading, description and See Product link.

The image uses product-specific responsive dimensions rather than relying on the SVG's intrinsic dimensions at every viewport.

#### 3. ZX7 Speaker product section

Implemented the ZX7 product section using:

- `assets/zx7-speaker.svg`
- `.category-product`
- `.category-product--reverse`
- `.category-product--without-eyebrow`
- `.category-product--zx7`

The reverse modifier creates the alternating desktop arrangement while preserving the normal stacked image-and-content order on mobile and tablet.

The shared no-eyebrow modifier handles the different content-frame heights and vertical spacing required by products without an eyebrow.

#### 4. Shared components

Reused existing components rather than creating new page-specific copies:

- Site header and responsive navigation.
- Category-page banner.
- Category product component and stylesheet.
- Category navigation.
- Best Audio Gear section.
- Footer.

The shared category-product stylesheet continues to handle common product structure, typography, image cards, buttons and responsive layouts.

Product-specific differences remain isolated through modifier classes.

### Responsive testing and verification

The Speakers page was visually inspected and approved at all three Figma reference viewport widths.

| Viewport | Reference | Result |
|---:|---|---|
| 375px | Mobile | Approved |
| 768px | Tablet | Approved |
| 1440px | Desktop | Approved |

Product section positions were compared against the supplied Figma page coordinates.

| Product | Desktop Y | Tablet Y | Mobile Y |
|---|---:|---:|---:|
| ZX9 Speaker | 496px | 456px | 256px |
| ZX7 Speaker | 1216px | 1282px | 1100px |

#### ZX9 image dimensions

| Viewport | Displayed image dimensions |
|---|---:|
| Mobile | 202.2 × 243px |
| Tablet | 202.2 × 243px |
| Desktop | 291.24 × 350px |

#### ZX7 image dimensions

| Viewport | Displayed image dimensions |
|---|---:|
| Mobile | 169.17 × 243px |
| Tablet | 169.17 × 243px |
| Desktop | 268.02 × 385px |

Browser geometry was checked using `getBoundingClientRect()` and computed styles. The measurements were compared with Figma positions and dimensions, alongside visual inspection of image composition, text wrapping and section spacing.

### Technical decisions

**Shared no-eyebrow modifier**

The absence of an eyebrow changes the height and spacing requirements of a product content frame.

Instead of leaving unused space or duplicating the product component, the implementation uses the shared `.category-product--without-eyebrow` modifier.

Its responsive content-frame dimensions are:

| Viewport | Content-frame height |
|---|---:|
| Mobile | 297px |
| Tablet | 267px |
| Desktop | 308px |

The modifier also accounts for the required section spacing at mobile and tablet widths.

This modifier is reusable for other products that do not require an eyebrow.

**ZX7 desktop content alignment**

The ZX7 desktop composition requires its content frame to begin 144px below the product section's top edge.

This alignment is implemented with a product-specific selector:

`.category-product--zx7 .category-product__content`

The rule is scoped to ZX7 so that the shared no-eyebrow behaviour does not unintentionally alter the alignment of other products, including the XX99 Mark I.

**Alternating product layouts**

The existing reverse modifier is reused for ZX7. The markup order remains consistent across viewports, while CSS controls the desktop visual arrangement.

**Product-specific image sizing**

The ZX9 and ZX7 SVG assets have different intrinsic dimensions and different Figma display dimensions.

Explicit image sizing is therefore retained for each product instead of assuming that all product images should share identical dimensions.

**Design system authority**

No new global design tokens or design-system rules were introduced. The existing `DESIGN_SYSTEM.md` remains unchanged.

### Important debugging discoveries

- Products without an eyebrow may require different content-frame heights at different responsive breakpoints.
- Shared modifiers should describe reusable component behaviour, while product-specific modifiers should handle individual composition requirements.
- Desktop content alignment can differ from mathematical vertical centering when the Figma composition deliberately positions the content asymmetrically.
- SVG intrinsic dimensions do not automatically determine the correct rendered dimensions.
- Removing an unused product section from a copied page template should not remove the shared category navigation, Best Audio Gear section or footer.
- Page-specific active navigation states must be checked independently in the desktop navigation, mobile menu and footer.

### Lessons learned

- A shared component architecture makes additional category pages easier to implement without duplicating entire stylesheets.
- Modifier-based styling provides flexibility while keeping common component behaviour centralized.
- Figma measurements should guide layout decisions rather than arbitrary pixel adjustments.
- Responsive verification should include numerical browser measurements and visual inspection.
- Documentation should capture both the final implementation and the reasoning behind important technical decisions.

### Outstanding work

- Earphones category page.
- Product detail pages.
- Shopping cart and checkout functionality.
- Broader accessibility review and cross-browser testing.

---

## Development Entry 08 – Responsive Earphones Category Page

**Date:** 16 December 2026

### Objective

Implement the responsive Earphones category page using the shared category-page architecture established during the Headphones and Speakers implementations.

The page features one product:

- YX1 Wireless Earphones.

The implementation reuses the existing site header, responsive navigation, category-page banner, category product component, category navigation, Best Audio Gear section and footer.

### Work completed

#### 1. Earphones category page structure

Created `earphones.html` using the established category-page structure.

Implemented the responsive category-page banner with the title `Earphones`.

Added a single YX1 Wireless Earphones product section using the shared category product structure.

Updated the page navigation to identify Earphones as the current page in:

- Desktop navigation.
- Mobile navigation.
- Footer navigation.

Retained the shared category navigation, Best Audio Gear section and footer.

#### 2. YX1 Wireless Earphones product section

Implemented the YX1 product section using:

- `assets/yx1-earphone.svg`
- `.category-product`
- `.category-product--yx1`

The product section includes:

- New Product eyebrow.
- YX1 Wireless Earphones heading.
- Product description.
- See Product CTA.

The exact product description is:

"Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature."

The headline uses two spans:

- `YX1 Wireless`
- `Earphones`

This preserves the intended two-line heading composition.

#### 3. YX1 artwork investigation and implementation

Investigated the available YX1 SVG assets and the corresponding Figma image layers.

The exported `assets/yx1-earphone.svg` has intrinsic dimensions of 296 × 298px, matching the dimensions of the inner product/shadow group in the desktop Figma design.

An attempted separate export, `yx1-category-image.svg`, produced an identical file. The two files were confirmed to have matching SHA256 hashes.

The duplicate asset was removed, and the implementation retained one product artwork asset:

`assets/yx1-earphone.svg`

The selected artwork is positioned using the YX1-specific modifier rather than introducing another duplicated image asset.

#### 4. Shared component reuse

Reused the established components:

- Site header and responsive navigation.
- Category-page banner.
- Category product structure and stylesheet.
- Shared category navigation.
- Best Audio Gear section.
- Responsive footer.

The existing product content styles were sufficient for the YX1 layout. No additional content-layout rules were required.

Only YX1-specific image positioning and dimensions were added to `category-product.css`.

### Responsive testing and verification

The Earphones page was visually inspected and approved at all three supplied Figma reference widths.

| Viewport | Reference | Result |
|---:|---|---|
| 375px | Mobile | Approved |
| 768px | Tablet | Approved |
| 1440px | Desktop | Approved |

#### Product section dimensions

| Viewport | Section position | Section dimensions |
|---|---|---|
| Mobile | X: 24px, Y: 256px | 327 × 724px |
| Tablet | X: 39px, Y: 456px | 689 × 706px |
| Desktop | X: 165px, Y: 496px | 1110 × 560px |

#### YX1 image card dimensions

| Viewport | Position | Dimensions |
|---|---|---|
| Mobile | X: 24.17px, Y: 256px | 327 × 352px |
| Tablet | X: 39.5px, Y: 456px | 689 × 352px |
| Desktop | X: 165px, Y: 496px | 540 × 560px |

#### YX1 product artwork dimensions

| Viewport | Position | Dimensions |
|---|---|---|
| Mobile | X: 66.67px, Y: 296px | 242 × 244px |
| Tablet | X: 263px, Y: 496px | 242 × 244px |
| Desktop | X: 287px, Y: 627px | 296 × 298px |

The browser measurements were compared with the Figma product-group coordinates. The fractional horizontal differences on mobile and tablet result from the centered image-card layout.

#### Content layout verification

The existing shared content styles matched the Figma measurements at all three reference widths.

**Mobile — 375px**

| Element | Browser position | Dimensions |
|---|---|---|
| Content frame | X: 24.17px, Y: 640px | 327 × 340px |
| Eyebrow | Y: 640px | 199 × 19px |
| Headline | Y: 683px | 327 × 76px |
| Description | Y: 783px | 327 × 125px |
| CTA | Y: 932px | 160 × 48px |

**Tablet — 768px**

| Element | Browser position | Dimensions |
|---|---|---|
| Content frame | X: 98px, Y: 860px | 572 × 302px |
| Eyebrow | Y: 860px | 199 × 19px |
| Headline | Y: 895px | 572 × 88px |
| Description | Y: 1015px | 572 × 75px |
| CTA | Y: 1114px | 160 × 48px |

**Desktop — 1440px**

| Element | Browser position | Dimensions |
|---|---|---|
| Content frame | X: 830px, Y: 604.5px | 445 × 343px |
| Eyebrow | Y: 604.5px | 199 × 19px |
| Headline | Y: 639.5px | 445 × 88px |
| Description | Y: 759.5px | 445 × 100px |
| CTA | Y: 899.5px | 160 × 48px |

The half-pixel desktop position differences are consistent with fractional layout alignment and did not require arbitrary CSS offsets.

### Technical decisions

**Shared content component**

The existing `.category-product` content styles already produced the required YX1 layout at mobile, tablet and desktop widths.

No additional content-specific CSS overrides were introduced.

**Correct headline structure**

The initial headline markup caused `Wireless Earphones` to wrap onto two lines, creating an unintended three-line headline.

The browser measurements showed that this added 38px to the content frame and pushed the description and CTA down by the same amount.

The issue was resolved by changing the heading spans to:

- `YX1 Wireless`
- `Earphones`

This restored the intended two-line headline and brought the content frame back to its exact 340px mobile height without changing the CSS.

**YX1-specific image modifier**

The image requirements differ from the ZX9 and ZX7 products.

The `.category-product--yx1` modifier isolates the YX1 image sizing and positioning.

Mobile and tablet use:

- Image-card top padding: 40px.
- Product artwork: 242 × 244px.

Desktop uses:

- Image-card top padding: 131px.
- Product artwork: 296 × 298px.

These rules allow the shared category product component to support YX1 without altering the other product layouts.

**Asset management**

The implementation retains one YX1 category product artwork asset, `assets/yx1-earphone.svg`.

The attempted duplicate export was removed after its SHA256 hash was confirmed to be identical to the existing asset.

**Design system authority**

No new global design tokens or design-system rules were introduced. The existing `DESIGN_SYSTEM.md` remains unchanged.

### Important debugging discoveries

- A headline wrapping problem can originate in HTML content structure rather than CSS typography or available width.
- Correctly grouping text into spans can restore the intended layout without introducing unnecessary style overrides.
- The existing category product component can accommodate products with different content and image requirements through scoped modifier classes.
- An SVG's intrinsic dimensions can match one Figma layer while another separately measured layer has different dimensions. The exported artwork and actual rendered composition must be inspected independently.
- Identical asset exports should not be retained as separate files without a genuine implementation requirement.
- Fractional browser coordinates should be evaluated against the actual rendered geometry rather than corrected with arbitrary offsets.

### Lessons learned

- Investigate content wrapping before changing typography or dimensions.
- Reuse shared content styles when they already match the design.
- Isolate product-specific artwork requirements through modifiers.
- Verify image and content geometry independently at each responsive breakpoint.
- Keep the project asset library free of unnecessary duplicates.
- Measurement-driven implementation helps preserve visual consistency across multiple category pages.

### Outstanding work

- Product detail pages.
- Shopping cart and checkout functionality.
- Broader accessibility review and cross-browser testing.

## Development Entry 09 – Responsive XX99 Mark II Product Detail Page and Project-Wide Spacing Refinement

### Objective

Implement the first responsive product-detail page using the supplied Frontend Mentor Audiophile Figma design, while maintaining the established component architecture, visual consistency and responsive layout conventions.

After completing the page, review and refine vertical section spacing across the existing project so that major page sections use a consistent, maintainable spacing system.

### Design references and principles

- Figma remains the source of truth for composition, dimensions, spacing, artwork and responsive layouts.
- Existing shared components should be reused where their structure and styling already match the design.
- Product-specific requirements should remain scoped to the product-detail implementation.
- Page-level section spacing should be separated from component-internal spacing.
- All responsive adjustments should be validated against measured browser geometry rather than arbitrary CSS corrections.

### Work completed

#### 1. XX99 Mark II product-detail page structure

Created `product-xx99-mark-two-headphones.html` with the following main sections:

- Product overview and purchase controls.
- Product features and included box contents.
- Product image gallery.
- Related product recommendations.
- Shared category navigation.
- Shared Best Audio Gear section.
- Shared footer.

The page uses a dedicated `.product-detail-page__sections` wrapper to organize its major content sections in a vertical layout.

The Go Back element remains outside this wrapper.

#### 2. Product overview and purchase controls

Implemented the product overview containing:

- Product artwork.
- New Product eyebrow.
- Product title and description.
- Price.
- Quantity selection controls.
- Add to Cart control.

The product overview and purchase controls use dedicated component stylesheets to keep their responsibilities separate.

#### 3. Product features and box contents

Implemented the features section with separate content areas for:

- Product description and features.
- Included accessories and quantities.

The component retains its own internal layout and typography rather than relying on page-level spacing rules.

#### 4. Product image gallery

Implemented the three-image product gallery using two smaller images stacked alongside one larger image.

The gallery artwork is maintained separately from the component layout, allowing the gallery's responsive presentation to be controlled independently.

#### 5. Product recommendations

Implemented three related-product recommendation cards, including product imagery, product names and navigation links.

The recommendation section has its own component styles while its incoming section gap is controlled by the product-detail page stylesheet.

#### 6. Shared component reuse

Reused the existing:

- Category navigation.
- Best Audio Gear section.
- Footer.
- Shared typography, color and button conventions.

No unnecessary duplicate shared components were introduced for the product-detail page.

### Project-wide section spacing refinement

After completing the product-detail page, the existing vertical spacing rules were reviewed across the homepage, category pages and product-detail page.

The objective was to separate global spacing values from the individual page layouts that consume them.

#### 1. Shared responsive section gap

Introduced the shared `--page-section-gap` token in `styles/global.css`.

| Viewport range | Section-to-footer gap |
|---|---:|
| Desktop: 1024px and above | 160px |
| Tablet and mobile: below 1024px | 120px |

This token controls the external separation between the final major page section and the footer.

#### 2. Homepage spacing

Introduced and organized page-level and homepage-specific spacing tokens.

The homepage uses fixed responsive spacing for its major shared sections, including category navigation and Best Audio Gear.

The featured-product sections retain fluid spacing through:

- `--home-gap-before-zx9`
- `--home-gap-between-featured-products`
- `--home-gap-before-yx1`

These values use `clamp()` to scale gradually within defined minimum and maximum limits.

The fluid spacing is deliberately limited to the homepage featured-product composition rather than replacing the fixed responsive section-spacing system.

#### 3. Category-page spacing

Introduced category-specific spacing tokens for:

- The first product section.
- Spacing between product sections.
- Category navigation.
- Best Audio Gear.

The standard desktop spacing is 160px, reducing to 120px below 1024px.

A mobile-specific exception maintains a 64px gap before the first product section below 600px, matching the intended mobile design.

#### 4. Product-detail page spacing

Introduced product-detail-specific spacing tokens for:

- Product features.
- Product gallery.
- Product recommendations.
- Category navigation.
- Best Audio Gear.

The page stylesheet, `styles/pages/product-detail.css`, now controls the incoming margins between these major sections.

The product-detail page uses 160px desktop gaps and 120px tablet/mobile gaps.

#### 5. Separation of component and page responsibilities

The spacing refinement established the following ownership:

- `styles/global.css` defines shared and page-specific spacing tokens.
- `styles/pages/home.css` controls homepage section spacing.
- `styles/pages/category.css` controls category-page section spacing.
- `styles/pages/product-detail.css` controls product-detail section spacing.
- Component stylesheets control internal component geometry, dimensions and content spacing.

Legacy component-level spacing declarations that duplicated page-level responsibilities were removed.

In particular:

- Removed obsolete category-navigation top padding from the shared category component.
- Removed the old fluid top-margin adjustment from the product-features component.
- Changed the product-recommendations component to retain horizontal centering without owning its incoming page-section margin.
- Removed duplicated product-detail page-level spacing rules from `styles/components/product-detail.css`.
- Consolidated the homepage Best Audio Gear rule so incoming and outgoing spacing are maintained in one place.

The Best Audio Gear component itself does not introduce additional top or bottom padding to simulate external page gaps.

### Responsive testing and verification

The product-detail page was validated at the following reference viewport widths:

| Viewport | Main section gaps | Best Audio Gear container height |
|---|---:|---:|
| Desktop – 1440px | 160px | 588px |
| Intermediate desktop – 1100px | 160px | — |
| Tablet – 768px | 120px | 658px |
| Mobile – 375px | 120px | 698px |

The five major transitions within the product-detail page were checked:

1. Product overview to features.
2. Features to product gallery.
3. Gallery to recommendations.
4. Recommendations to category navigation.
5. Category navigation to Best Audio Gear.

All five transitions matched the intended responsive spacing values.

#### Horizontal alignment verification

**Desktop – 1440px**

- Product overview, features and gallery use a 1110px content width.
- Their left alignment is X = 165px.

**Tablet – 768px**

- Content remains centered with approximately 39px side gutters.
- Minor fractional width differences between component wrappers were accepted where their rendered alignment remained correct.

**Mobile – 375px**

- The main product sections use approximately 327px of content width.
- Side gutters remain approximately 24px.

#### Best Audio Gear and footer verification

The final section-to-footer spacing was checked independently of the Best Audio Gear component height.

- Desktop: 160px.
- Tablet and mobile: 120px.
- Best Audio Gear internal bottom padding: 0px.

The same external-spacing principle was applied to the homepage and category pages.

#### CSS ownership verification

PowerShell selector-count checks confirmed:

- One homepage Best Audio Gear page-level rule.
- One category-page Best Audio Gear page-level rule.
- One rule for each of the five product-detail section-spacing selectors.
- No remaining duplicate product-recommendations, category-navigation or Best Audio Gear page-level rules in `styles/components/product-detail.css`.

A final visual inspection confirmed that the spacing cleanup did not introduce visible layout regressions.

### Important debugging discoveries

- A component's internal padding should not be used to imitate the external gap between major page sections.
- Moving section spacing into page-level styles makes the relationship between page composition and reusable components easier to understand.
- Global tokens do not require every page to use identical spacing at every transition. Explicit page-specific tokens preserve intended design differences.
- Fluid spacing is useful where gradual viewport scaling is appropriate, but fixed responsive spacing remains preferable for section boundaries that have defined Figma values.
- `margin-inline: auto` can preserve horizontal centering while page-level CSS independently controls incoming vertical spacing.
- The height of a responsive component can legitimately differ across breakpoints while its external section spacing remains consistent.
- CSS selector-count checks provide a useful way to detect duplicated responsibilities, but they complement rather than replace browser measurements and visual inspection.

### Technical decisions

- Retained a hybrid spacing system: fixed responsive section gaps and fluid homepage featured-section gaps.
- Kept shared spacing tokens in `styles/global.css`.
- Kept page-level section spacing in the relevant page stylesheets.
- Preserved component-level ownership of internal layouts.
- Kept explicit responsive exceptions where required by the Figma design.
- Avoided introducing arbitrary offsets to correct layouts that already matched the measured geometry.

### Lessons learned

- Establish clear ownership between global tokens, page layouts and component styles.
- Reuse shared components without allowing them to dictate unrelated page-level spacing.
- Validate both section-boundary gaps and component-internal geometry.
- Use `clamp()` purposefully rather than making every spacing value fluid.
- Check the rendered layout at desktop, tablet and mobile widths after making shared CSS changes.
- Keep documentation aligned with actual implementation decisions so future pages can follow the same architecture.

### Outstanding work

- Additional product-detail pages.
- Shopping cart and checkout functionality.
- Broader accessibility review and cross-browser testing.
- Further responsive implementation and verification as additional pages are introduced.

### Next milestone

Continue with the next product-detail page, reusing the established product-detail component architecture and responsive spacing system while validating its unique Figma requirements.
