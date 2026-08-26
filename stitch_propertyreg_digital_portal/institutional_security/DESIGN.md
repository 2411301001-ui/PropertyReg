---
name: Institutional Security
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#0051d5'
  on-secondary: '#ffffff'
  secondary-container: '#316bf3'
  on-secondary-container: '#fefcff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002113'
  on-tertiary-container: '#009668'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#dbe1ff'
  secondary-fixed-dim: '#b4c5ff'
  on-secondary-fixed: '#00174b'
  on-secondary-fixed-variant: '#003ea8'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  mono-label:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  max-width: 1280px
---

## Brand & Style

The design system is anchored in **Corporate Modernism**, prioritizing institutional trust, legal clarity, and administrative efficiency. The aesthetic avoids fleeting trends like glassmorphism or neomorphism in favor of a "Secure Fintech" approach: precise, stable, and highly legible.

The emotional response should be one of "Absolute Certainty." Every interaction must feel deliberate and protected, mirroring the gravity of property ownership and legal registration. The interface uses generous whitespace to prevent cognitive overload during complex document filing, while maintaining a high information density in data-heavy tables and property ledgers.

## Colors

The palette is rooted in deep, authoritative tones. **Primary Navy (#0F172A)** is used for structural elements, navigation, and primary headings to establish a foundation of stability. **Royal Blue (#2563EB)** serves as the primary action color, directing the user's attention to essential tasks and progress-related triggers.

**Success and Status:**
- **Success:** #10B981 (Teal/Emerald) – used for verified titles and completed registrations.
- **Warning:** #F59E0B (Amber) – indicates pending reviews or expired documentation.
- **Error:** #EF4444 (Red) – signifies rejected filings or critical data errors.
- **Info/Review:** #3B82F6 (Blue) – used for items under administrative audit.

**Background Strategy:** 
Surfaces primarily use **White (#FFFFFF)** with secondary sections in **Light Gray (#F8FAFC)** to distinguish between global layout and content containers.

## Typography

This design system utilizes **Inter** exclusively for its exceptional legibility in data-intensive environments. The type scale is strictly hierarchical. 

- **Weight Usage:** Use `700` (Bold) only for major section headers. Use `600` (Semi-Bold) for sub-headers and button labels. Use `400` (Regular) for all body copy and descriptions.
- **Micro-copy:** For document IDs and property reference numbers, use `label-sm` with a slightly increased letter spacing to ensure character distinction.
- **Paragraphs:** Always use `body-md` for instructional text to ensure accessibility standards are exceeded.

## Layout & Spacing

The layout follows a **12-column fixed grid** on desktop (max-width 1280px) and a **4-column fluid grid** on mobile. The spacing system is built on a 4px baseline, but defaults to 8px increments for standard component gaps.

**Layout Rules:**
- **Vertical Rhythm:** Use 32px (xl) between major sections and 16px (md) between related elements within a card.
- **Information Density:** For data tables (Property Ledgers), decrease the row height to a compact 48px to allow more records to be visible above the fold.
- **Safe Zones:** Form fields should always be centered in a 6-column span on desktop to prevent excessively long line lengths that hinder readability.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Minimal Ambient Shadows**. The design avoids heavy shadows to maintain a professional, "flat-plus" appearance.

- **Level 0 (Base):** Light Gray (#F8FAFC) background.
- **Level 1 (Cards/Surface):** Pure White (#FFFFFF) with a 1px border in #E2E8F0.
- **Level 2 (Active/Hover):** A subtle shadow (0px 4px 6px -1px rgba(15, 23, 42, 0.1)).
- **Level 3 (Modals/Overlays):** A more pronounced shadow (0px 10px 15px -3px rgba(15, 23, 42, 0.15)) to indicate a break from the main process flow.

Depth is used sparingly to signify interactivity. If an element is not a card or a button, it should remain flat.

## Shapes

The shape language is **Soft (0.25rem)**, reflecting a professional balance between modern tech and institutional rigidity. 

- **Buttons & Inputs:** Use the base `rounded` (4px).
- **Cards & Containers:** Use `rounded-lg` (8px) to provide a gentle container for dense information.
- **Tags/Status Badges:** Use `rounded-xl` (12px) to distinguish them from interactive buttons.
- **Avatars/Indicators:** Use full circular cropping (pill-shaped) for profile images or document status dots.

## Components

**Buttons:**
- **Primary:** Solid #2563EB with White text. No gradients. Focus state: 2px offset ring in Primary Navy.
- **Secondary:** White background with #0F172A border and text. Use for "Save Draft" or "Cancel".
- **Tertiary/Ghost:** No border. Use for secondary navigation within cards.

**Inputs & Forms:**
- **Fields:** 48px height for accessibility. #F8FAFC background with #CBD5E1 border.
- **Focus State:** 1px #2563EB border with a subtle 3px blue outer glow.
- **Labels:** Always positioned above the field in `label-md` weight. No floating labels.

**Property Cards:**
- White background, 1px border. The header of the card should use a #F8FAFC background tint to separate title from content.

**Registration Timeline:**
- **Horizontal (Desktop) / Vertical (Mobile):** Use a solid 2px line in #E2E8F0. Completed steps use a solid #10B981 circle with a checkmark. The current step uses a pulsing #2563EB ring.

**Data Tables:**
- Alternating row stripes are not used. Instead, use thin #F1F5F9 separators. The header row should be #0F172A with white text for maximum contrast.