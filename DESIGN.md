---
name: Studio Aura
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#e9c176'
  on-secondary: '#412d00'
  secondary-container: '#604403'
  on-secondary-container: '#dab36a'
  tertiary: '#d0cdd0'
  on-tertiary: '#303032'
  tertiary-container: '#b4b2b4'
  on-tertiary-container: '#454547'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#e4e2e4'
  tertiary-fixed-dim: '#c8c6c8'
  on-tertiary-fixed: '#1b1b1d'
  on-tertiary-fixed-variant: '#474649'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.15em
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 160px
---

## Brand & Style

This design system embodies the concept of "discreet luxury," drawing inspiration from high-end architectural monographs and the curated serenity of boutique hotels. The brand persona is authoritative yet quiet, prioritizing architectural precision and material honesty over decorative flair.

The visual style is a specialized form of **Minimalism** blended with **Tonal Layering**. It relies on high-contrast typography and extreme whitespace to create a sense of exclusivity and "breathable" luxury. Interaction should feel deliberate and rhythmic, utilizing slow, easing transitions that mimic the physical experience of moving through a well-lit space. The aesthetic avoids all trends associated with "tech" or "SaaS," leaning instead toward a timeless, editorial feel.

## Colors

The palette is rooted in deep, atmospheric neutrals to create a "sanctuary" effect. 

- **Primary & Secondary:** "Champagne Gold" (#D4AF37) and "Muted Brass" (#C5A059). These are used sparingly for interactive cues, focal points, and subtle borders. They must never occupy large surface areas.
- **Backgrounds:** A tiered system of "Matte Black" (#0A0A0A) for the base layer, "Deep Charcoal" (#121212) for content containers, and "Warm Slate" (#1C1C1E) for elevated components.
- **Text:** High-contrast ivory (#F5F5F7) for headings to ensure readability against dark backgrounds, and muted silver (#A1A1A6) for secondary body text.

The "less is more" philosophy dictates that color is used only to signify value or intent, never for decoration.

## Typography

The typographic hierarchy relies on the tension between the romantic, high-contrast curves of the serif and the functional, technical precision of the sans-serif.

- **Headings:** Use Playfair Display. Headlines should be set with slightly tighter letter-spacing to emphasize the elegance of the letterforms. Large display sizes are encouraged to create "editorial" moments.
- **Body:** Use Manrope. Body text should be airy, with generous line-height to maintain the minimalist aesthetic and improve legibility on dark surfaces.
- **Labels:** Small caps with wide tracking are used for navigation, captions, and overlines to evoke the feel of architectural blueprints or gallery plaques.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy with expansive margins. The layout is inspired by luxury interior floor plans—structured, intentional, and balanced.

- **Grid:** A 12-column grid for desktop with wide 32px gutters to prevent content density.
- **Whitespace:** Vertical spacing between sections should be aggressive (120px–160px). This "empty" space is a core brand asset, signaling that the content is important enough to stand alone.
- **Alignment:** Use asymmetrical compositions where images or text blocks are offset from the center, creating a dynamic, gallery-like flow.
- **Mobile:** Transition to a 4-column grid with reduced margins (24px), but maintain significant vertical padding to preserve the premium feel.

## Elevation & Depth

To maintain the "discreet luxury" aesthetic, this design system rejects heavy drop shadows in favor of **Tonal Layers** and **Subtle Border-play**.

- **Surface Tiers:** Depth is communicated through slight color shifts in the background. A base surface at #0A0A0A might hold a card at #121212.
- **Borders:** Use ultra-thin (1px) borders in Muted Brass (#C5A059) or Deep Slate (#2C2C2E) to define areas. These act like "architectural lines" rather than containers.
- **Glassmorphism:** Use sparingly for navigation overlays. A subtle backdrop blur (20px) with a 10% opacity white tint creates a "frosted glass" effect reminiscent of high-end storefronts.
- **Shadows:** If required for extreme elevation (e.g., modals), use large, diffused "ambient" shadows with 0% offset and 40px blur, using a black tint to softly lift the element without appearing "digital."

## Shapes

The shape language is strictly **Sharp (0px)**. 

Rectilinear forms mirror architectural structures, stone slabs, and framed photography. Sharp corners convey precision, discipline, and a bespoke nature. Circular elements are reserved exclusively for icon buttons or specific decorative accents (like a "seal of quality") to provide a singular point of contrast against the rigid grid.

## Components

Components should feel like "furniture" within the UI—solid, well-crafted, and functional.

- **Buttons:** Primary buttons are outlined in Champagne Gold with no fill, transitioning to a solid Gold fill with dark text on hover. Text is always Label-caps.
- **Inputs:** Minimalist bottom-border only. On focus, the border color shifts from Slate to Brass with a graceful 300ms transition.
- **Cards:** No shadows. Cards are defined by tonal background shifts or thin 1px borders. Images within cards should have a subtle desaturation filter that clears on hover.
- **Navigation:** A hidden "drawer" or a very slim top-bar. Use elegant, slow-drawn underlines for active states.
- **Lists:** High-density lists are avoided. Instead, use "Gallery Lists" where each item has significant padding and a thin separator line.
- **Transitions:** Use `cubic-bezier(0.22, 1, 0.36, 1)` for all animations (the "Expo" ease) to create a sophisticated, smooth motion signature.