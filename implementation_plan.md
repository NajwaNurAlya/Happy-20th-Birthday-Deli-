# Redesign "Ayah" (Galaxy Theme) to "Bunda" (Flower Garden Theme)

This plan outlines the steps to refactor the existing birthday website into an elegant, feminine, and cinematic "Flower Garden" theme for Bunda, following the specified requirements. We will retain the core HTML/CSS/JS structure and logic while completely overhauling the visual identity.

## User Review Required

Please review the proposed approach for CSS Art elements (such as the gate, bouquet, and flowers). We will use pure CSS and SVG to craft these elements to ensure high resolution and fluid animations without relying on external image assets. If this approach is acceptable, we will proceed.

## Proposed Changes

---

### UI & Aesthetics
The design language will shift from dark/space to light/elegant garden.
- **Color Palette**: 
  - Primary: White (`#FAFAF8`), Cream (`#FFF8F2`), Blush Pink (`#F8E7EB`), Dusty Rose (`#DFA5B5`).
  - Secondary: Sage Green (`#C8D2C3`), Olive Green (`#A6B39D`).
  - Accent: Soft Gold (`#D8B56A`).
- **Typography**: 
  - *Great Vibes* for script headings.
  - *Cormorant Garamond* for serif headings.
  - *Poppins* for body text.

---

### `index.html`

#### [MODIFY] `index.html`
- **Metadata**: Update title to "Happy Birthday, Bunda 🤍".
- **Intro Section**:
  - Replace the magic door (`#door`) with an elegant white gate (`#gate`).
  - Add text: "Selamat Datang" and "Untuk Bunda Tercinta 🤍" above the gate.
  - Add hint text: "Buka gerbangnya pelan-pelan ya, Bun."
- **Background Layer**:
  - Update semantic tags to represent garden background layers (e.g., `#sky-layer`, `#bokeh-layer`, `#swaying-flowers`).
- **Hero Section**:
  - Add "Happy Birthday Bunda 🤍" and an introductory paragraph.
- **Photo Gallery**:
  - Update section heading to fit the new theme.
  - Ensure photo layout uses `width: 100%; height: auto;` to preserve original aspect ratios.
- **Quote Section (NEW)**:
  - Add the requested quote: "Di setiap rumah selalu ada seseorang yang membuat semuanya terasa hangat..."
- **Letter Section**:
  - Update the letter content to match the provided draft for Bunda.
  - Add HTML structure for a cream envelope, satin ribbon, and floral bouquet (White Rose, Peony, Baby's Breath, Hydrangea, Eucalyptus) using CSS/HTML structures.
- **Ending Section (NEW)**:
  - Add a dedicated section at the bottom for the blooming garden and final birthday message.

---

### `style.css`

#### [MODIFY] `style.css`
- **Global Styles**: Replace dark space variables with the new elegant flower garden palette. Set a warm sky gradient via `body::before` and soft bokeh via `body::after`.
- **Intro & Gate**: 
  - Style the white gate with elegant borders, slight shadows, and a soft glow on hover.
  - Style the glowing transition effect (golden white light expanding to white).
- **Hero & Living Background**:
  - Implement soft animations for swaying flowers, floating sparkles, and gentle leaf movements.
- **Gallery (Scrapbook Layout)**:
  - Use a masonry-style or staggered layout for the photo grid.
  - Add scrapbook aesthetics: white frames, slight random rotations, soft shadows, and decorative CSS elements (like small ribbons or pressed flowers).
- **Quote Section**: 
  - Elegant serif typography, fading in on scroll.
- **Letter & Envelope**: 
  - Style the envelope as cream-colored with an embossed texture.
  - Create the satin ribbon using CSS borders/gradients.
  - Style the CSS-art bouquet elements.
- **Animations**:
  - Replace star animations with falling petals (various sizes/opacities) and sparkles.
  - Refine all transitions using `cubic-bezier()` for a cinematic feel.

---

### `script.js`

#### [MODIFY] `script.js`
- **Background Particles**: Replace the star generation logic with logic to generate bokeh, sparkles, and occasionally butterflies.
- **Opening Transition Sequence**:
  - Orchestrate the new opening: Gate opens -> Golden light shines from behind -> Light expands -> Petals fly -> Screen turns soft white -> Fade to Hero section.
- **Letter Interaction Sequence**:
  - Stage 1: Ribbon unties/fades out.
  - Stage 2: Envelope flap opens.
  - Stage 3: Bouquet rises and rests for 2 seconds.
  - Stage 4: Letter rises from behind the bouquet.
  - Stage 5: Letter slightly enlarges and text fades in.
- **Flower Shower**: 
  - Implement a refined particle system spawning White Rose, Pink Rose, Peony, and Hydrangea petals when the letter rises.
- **Scroll Effects**:
  - Add IntersectionObserver to trigger the Quote Section fade-in and the Final Section's blooming flowers sequence.

## Verification Plan

### Automated Tests
- Validate HTML/CSS/JS syntax.
- Ensure no external images (besides the photos in `foto/`) are broken or missing.

### Manual Verification
- Open `index.html` in the browser and verify the opening sequence feels cinematic.
- Ensure the background audio plays continuously after the first interaction.
- Check the scrapbook gallery layout for natural, non-cropped image display.
- Walk through the letter interaction sequence to ensure timing is precise and emotional.
- Scroll to the bottom to verify the final quote and blooming animation.
- Test across responsive breakpoints (Mobile, Tablet, Desktop) to ensure animations run smoothly.
