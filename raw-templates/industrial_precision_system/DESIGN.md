---
name: Industrial Precision System
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c8'
  surface-tint: '#5d5f5f'
  primary: '#5d5f5f'
  on-primary: '#ffffff'
  primary-container: '#ffffff'
  on-primary-container: '#747676'
  inverse-primary: '#c6c6c7'
  secondary: '#385f94'
  on-secondary: '#ffffff'
  secondary-container: '#9dc3fe'
  on-secondary-container: '#265084'
  tertiary: '#5a5f64'
  on-tertiary: '#ffffff'
  tertiary-container: '#ffffff'
  on-tertiary-container: '#72767c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#d5e3ff'
  secondary-fixed-dim: '#a6c8ff'
  on-secondary-fixed: '#001c3b'
  on-secondary-fixed-variant: '#1c477b'
  tertiary-fixed: '#dfe3e9'
  tertiary-fixed-dim: '#c3c7cd'
  on-tertiary-fixed: '#171c20'
  on-tertiary-fixed-variant: '#43474c'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Source Sans 3
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Source Sans 3
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Source Sans 3
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  max-width: 1440px
---

## Brand & Style

The design system is engineered to evoke the structural integrity and precision of steel fabrication. The brand personality is authoritative, "heavy-duty," and uncompromisingly professional. It targets B2B stakeholders, architects, and site engineers who value reliability and technical excellence.

The visual style is a fusion of **Modern Corporate** and **Functional Industrialism**. It utilizes a "Construction Grid" logic—everything is aligned to a rigid structural framework to mirror the precision of Pre-Engineered Buildings (PEB). Aesthetics are driven by high contrast, structural borders, and a rejection of unnecessary decoration, focusing instead on clarity and "engineering-grade" information density.

## Colors

The palette is strictly functional, derived from architectural blueprints and raw structural materials.

- **Primary (Surface):** #FFFFFF. Used for the vast majority of backgrounds to ensure maximum legibility and a clean, modern workspace.
- **Secondary (Action/Structure):** #0B3C6F. A deep, dependable blue used for global navigation, primary buttons, and structural accents. It represents the "engineering" heart of the brand.
- **Neutral (Content/Ink):** #111111. Used for primary typography, borders, and heavy footers. It provides the "weight" necessary for an industrial brand.
- **Accent (Utility):** Light grey (#F3F4F6) is used for subtle section partitioning and disabled states.

Interactive states should exclusively use a 10% brightness shift of the secondary blue (darker for hover, lighter for active).

## Typography

The typographic hierarchy prioritizes "strength" and "technicality."

- **Headlines:** Use **Hanken Grotesk**. Its sharp, contemporary grotesque terminal cuts reflect the precision of laser-cut steel. All-caps should be used for section headers to increase the "monumental" feel.
- **Body:** Use **Source Sans 3**. It is a workhorse typeface that remains legible in technical specifications and long-form proposals.
- **Labels & Data:** Use **JetBrains Mono**. This monospaced font is used for technical specs, dimensions, and SKU numbers to provide a "calculated" engineering aesthetic.

Maintain tight tracking (letter-spacing) on large headlines to keep the visual weight concentrated.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy on desktop to maintain a feeling of solid, architectural structure. 

- **The 8px Grid:** All spacing, padding, and height values must be multiples of 8px.
- **Desktop:** 12-column grid, 1440px max-width, 24px gutters, and 64px outer margins.
- **Mobile:** 4-column fluid grid, 20px outer margins.
- **Structure:** Content sections should be separated by heavy 1px or 2px horizontal rules (#111111) rather than soft shadows. Whitespace should be generous between major sections to prevent the "heavy" colors from feeling claustrophobic.

## Elevation & Depth

This design system rejects soft shadows and ambient blurs in favor of **Structural Layering** and **Bold Outlines**.

- **Flat Depth:** Hierarchy is established through the use of solid fills (Secondary Blue vs. White) and 1px "Technical Borders" (#111111 or #D1D5DB).
- **Z-Axis:** Instead of shadows, use "Inset" effects or a slight offset (2px down, 2px right) with a solid black fill to create a pseudo-3D "Blueprint" look for interactive cards.
- **Overlays:** Modals should use a high-opacity (80%) dark overlay (#111111) to maintain focus on the white container, which should be framed with a thick 2px border.

## Shapes

The shape language is dominated by **Sharpness**.

- **Corners:** Use a global "Soft" setting (0.25rem / 4px) only to prevent the UI from feeling dated or hostile, but maintain sharp 90-degree corners for structural containers and images.
- **Indicators:** Use diagonal cuts (45-degree chamfers) on decorative elements or buttons to mimic the look of machined steel.
- **Icons:** Use medium-stroke (2px) line icons. Avoid rounded terminals; choose icons with square caps to match the typography.

## Components

### Buttons
- **Primary:** Deep Industrial Blue (#0B3C6F) background, white text, 0.25rem radius. High-contrast hover (Secondary Blue at 110% darkness).
- **Secondary:** White background, 2px Near-Black (#111111) border, black text.
- **Tertiary:** Text-only with a 2px underline that appears on hover, using JetBrains Mono for a "link as spec" feel.

### Input Fields
- **Default:** 1px solid border (#D1D5DB) with a sharp corner.
- **Focus State:** 2px solid Deep Industrial Blue (#0B3C6F). Labels should always be visible above the field in all-caps JetBrains Mono.

### Cards & Containers
- Use a 1px border (#111111). Header areas of cards should have a subtle Light Grey (#F3F4F6) background to separate "Control" from "Content."

### Technical Data Tables
- High-density rows with 1px horizontal borders. Zebra-striping should be avoided; use thin lines to maintain the "blueprint" aesthetic. Header cells should be Industrial Blue with white text.

### Progress Indicators
- For construction/project tracking, use solid block bars. Avoid gradients or rounded "pills."