---
name: Shift & Stills
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1b1c1c'
  surface-container: '#1f2020'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e4e2e1'
  on-surface-variant: '#c4c7c8'
  inverse-surface: '#e4e2e1'
  inverse-on-surface: '#303030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c6c6c7'
  primary: '#ffffff'
  on-primary: '#2f3131'
  primary-container: '#e2e2e2'
  on-primary-container: '#636565'
  inverse-primary: '#5d5f5f'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#4a4949'
  on-secondary-container: '#bab8b7'
  tertiary: '#ffffff'
  on-tertiary: '#2f3131'
  tertiary-container: '#e2e2e2'
  on-tertiary-container: '#636565'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c7'
  on-primary-fixed: '#1a1c1c'
  on-primary-fixed-variant: '#454747'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474646'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#131313'
  on-background: '#e4e2e1'
  surface-variant: '#353535'
typography:
  display-lg:
    fontFamily: Anybody
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Anybody
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Anybody
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Anybody
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Anybody
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.1'
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 128px
---

## Brand & Style

This design system is engineered for a premium automotive media agency where precision meets high-performance aesthetics. The brand personality is authoritative, technical, and unapologetically masculine, drawing inspiration from high-end carbon fiber finishes and luxury garage interiors. 

The visual style is **Industrial-Elegant**. It mirrors the aerodynamic lines of a supercar—sharp, intentional, and stripped of all unnecessary ornamentation. By utilizing a strict monochromatic palette and aggressive, technical typography, the interface recedes to the background, allowing high-resolution automotive photography and cinematic reels to serve as the primary visual engine. The emotional response should be one of "sophisticated speed": a professional, high-octane atmosphere that feels both exclusive and technologically advanced.

## Colors

The palette is strictly monochromatic to maintain a focus on the color-graded media content. 

- **Primary Background**: Pure Black (#000000) creates an infinite depth, ensuring the "letterboxing" of videos feels seamless with the UI.
- **Surface/Containers**: Deep Charcoal (#121212) provides subtle separation for cards and interactive sections.
- **Primary Action/Text**: Crisp White (#FFFFFF) delivers maximum contrast and high legibility.
- **Technical Accents**: Mid-tone grays (#2A2A2A and #4A4A4A) are reserved for borders, dividers, and disabled states, mimicking the appearance of brushed metal or matte plastic.

## Typography

The typography strategy leverages a "Fast and Slow" dynamic. 

**Headlines** use **Anybody** with a heavy weight and tight tracking. This creates a condensed, aerodynamic block of text that feels powerful and industrial. For Display sizes, use italicized variants to imply forward motion and speed.

**Body Text** utilizes **Inter** for its neutral, systematic clarity. Generous line-height is applied to ensure technical specs and project descriptions are easy to digest.

**Metadata & Technical Labels** use **JetBrains Mono** (Monospace). This reinforces the "Editor" and "Technical" aspect of the brand, appearing like camera settings, frame rates, or telemetry data.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain "gallery-grade" proportions. Use a 12-column grid with wide margins to create a sense of luxury through whitespace.

- **The Breath Rule**: Large-scale automotive shots should never feel cramped. Use `section-gap` (128px) between different project showcases.
- **Technical Alignment**: Interactive elements and text should align strictly to the grid lines. No "floating" centered text unless it is for a high-impact display quote.
- **Aspect Ratios**: All media containers should adhere to 16:9 or 2.35:1 (Cinemascope) ratios to honor the cinematic nature of the work.

## Elevation & Depth

This design system avoids traditional soft shadows. Depth is communicated through **Tonal Layers** and **Low-Contrast Outlines**.

1.  **Base (0dp)**: Pure Black (#000000) for the main canvas.
2.  **Raised (1dp)**: Deep Charcoal (#121212) for cards or navigation bars.
3.  **Defined Borders**: Instead of shadows, use 1px solid borders in #2A2A2A to define the edges of elements. This creates a "precision-milled" look.
4.  **Media Focus**: When a video or image is active, all other UI elements should dim to 40% opacity to "black out" the room for the viewer.

## Shapes

The shape language is **Sharp and Technical**. 

- **Corners**: Use 0px (Sharp) for all primary containers, buttons, and media players. This mimics the hard edges of industrial machinery and camera equipment. 
- **Icons**: Use stroke-based icons with consistent 2px weights and square terminals. Avoid rounded icon sets.
- **Interactive States**: Hover states should be indicated by a fill change (e.g., from transparent with a white border to solid white) rather than a shadow or scale effect.

## Components

- **Buttons**: Square corners. Primary buttons are solid White with Black text. Secondary buttons are outlined White with White text. Hover states should "invert" the colors instantly with no easing to feel mechanical and responsive.
- **Project Cards**: Full-bleed media with a technical overlay. Information like "FPS," "Shutter," and "Location" should be displayed in Mono labels in the corner.
- **Navigation**: Minimalist top-bar. Use uppercase `label-md` for links. The active state is indicated by a simple 2px bottom bar.
- **Inputs**: Underlined only or 1px bordered boxes. Use JetBrains Mono for placeholder text to maintain the technical vibe.
- **Media Player**: Custom-skinned controls. Sleek, thin seek bars (2px height) and high-contrast play/pause icons. No rounded play buttons.
- **Chips/Tags**: Small, rectangular boxes with 1px borders. Use for categorizing "Commercial," "Editorial," or "After-market."