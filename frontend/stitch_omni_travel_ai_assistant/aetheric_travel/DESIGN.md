---
name: Aetheric Travel
colors:
  surface: '#0c1321'
  surface-dim: '#0c1321'
  surface-bright: '#323949'
  surface-container-lowest: '#070e1c'
  surface-container-low: '#151b2a'
  surface-container: '#19202e'
  surface-container-high: '#232a39'
  surface-container-highest: '#2e3544'
  on-surface: '#dce2f6'
  on-surface-variant: '#c3c5d7'
  inverse-surface: '#dce2f6'
  inverse-on-surface: '#2a3040'
  outline: '#8d90a0'
  outline-variant: '#434654'
  surface-tint: '#b5c4ff'
  primary: '#b5c4ff'
  on-primary: '#00297b'
  primary-container: '#648aff'
  on-primary-container: '#00236d'
  inverse-primary: '#1a53d6'
  secondary: '#d2bbff'
  on-secondary: '#3f008e'
  secondary-container: '#6001d1'
  on-secondary-container: '#c9aeff'
  tertiary: '#45dfa4'
  on-tertiary: '#003825'
  tertiary-container: '#00a574'
  on-tertiary-container: '#003120'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00164d'
  on-primary-fixed-variant: '#003cad'
  secondary-fixed: '#eaddff'
  secondary-fixed-dim: '#d2bbff'
  on-secondary-fixed: '#25005a'
  on-secondary-fixed-variant: '#5a00c6'
  tertiary-fixed: '#68fcbf'
  tertiary-fixed-dim: '#45dfa4'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005137'
  background: '#0c1321'
  on-background: '#dce2f6'
  surface-variant: '#2e3544'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-base:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  ai-monospaced:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin-desktop: 80px
  container-margin-mobile: 20px
  gutter-desktop: 24px
  stack-gap-lg: 40px
  stack-gap-md: 24px
  stack-gap-sm: 12px
---

## Brand & Style

The design system is engineered for a premium, AI-native travel experience. The brand personality is **sophisticated, efficient, and visionary**, catering to modern travelers who value speed and technical precision. 

The visual style blends **Minimalism** with **Glassmorphism**. It utilizes a deep "Midnight Navy" dark mode as the canvas, allowing information to emerge through translucent layers and high-contrast accents. The aesthetic prioritizes clarity and reduced cognitive load, using generous whitespace and subtle borders to define the AI-driven hierarchy. The emotional response should be one of "quiet confidence"—where the technology feels powerful but remains unobtrusive.

## Colors

The palette is anchored in a deep **Midnight Navy** background to ensure maximum contrast and energy efficiency while providing more depth than pure black. 

- **Primary:** A "Digital Azure" used exclusively for high-priority interactive elements, AI-driven insights, and active states.
- **Secondary:** An "Electric Violet" used for secondary actions and subtle gradients within glass surfaces.
- **Tertiary:** A "Neo-Mint" used for success states and distinct AI highlights.
- **Neutrals:** A scale of cool grays and navies that define the "Glassmorphic" hierarchy.
- **Functional:** Success, Warning, and Error colors should be desaturated to fit the dark theme while maintaining visibility.

Use translucent white overlays (3%–8% opacity) for container surfaces to create the "frosted" effect against the dark background.

## Typography

This design system uses **Geist** for its technical precision and readability at small sizes. Its neutral, geometric construction reinforces the modern, AI-centric feel. 

- **Display & Headlines:** Use Geist with tighter letter spacing for a punchy, editorial look.
- **Body Text:** Geist regular for all standard communication.
- **Data & Labels:** **JetBrains Mono** is introduced for flight numbers, terminal codes, pricing, and AI logs to provide a "technical/data-driven" aesthetic.
- **Hierarchy:** Maintain high contrast between headlines (Pure White) and body text (Slate/Gray-400) to ensure readability against dark navy backgrounds.

## Layout & Spacing

The system follows a **Fluid Grid** model with a base-8 rhythm.

- **Desktop:** A 12-column grid with wide margins (80px) to center the booking interface. Layout is horizontal, placing search filters/AI chat on the left or in a floating sidebar, and results in a large central pane.
- **Mobile:** A single-column vertical flow with 20px side margins. Components reflow into a "stacked" configuration.
- **Whitespace:** Use "generous breathing room." AI chat modules should have significant top/bottom padding to separate the conversational interface from the transactional search results.
- **Gutters:** Standardized at 24px for desktop to prevent visual clutter in data-heavy travel tables.

## Elevation & Depth

Visual depth is achieved through **Glassmorphism** and **Tonal Layering** rather than traditional heavy shadows.

- **Level 0 (Background):** Midnight Navy (#0B1220).
- **Level 1 (Main Containers):** Translucent surface (3% white) with a 1px border (#FFFFFF 8% opacity). Apply a `backdrop-filter: blur(12px)`.
- **Level 2 (Active/Floating Elements):** Translucent surface (6% white) with a subtle outer glow using the Primary color at 5% opacity.
- **Interaction:** Hovering over a card should increase the border opacity to 20% and slightly sharpen the backdrop blur. Shadows, if used, should be extremely large and soft (60px blur, 10% opacity) with a slight blue tint.

## Shapes

The shape language is **Rounded**, balancing technical rigidity with approachable softness.

- **Standard Containers:** 0.5rem (8px) radius for most cards and inputs.
- **Interactive Pills:** Use `rounded-xl` (1.5rem / 24px) for search bars, AI input fields, and category chips (Flight/Train/Car) to make them feel "tactile" and distinct from the structural grid.
- **Borders:** Always 1px in width. Use "Inner Borders" (box-shadow inset) for glass elements to preserve the crispness of the corners.

## Components

- **AI Chat Module:** Features a "speech bubble" style using the `rounded-lg` token. User messages are right-aligned with a subtle violet gradient; AI messages are left-aligned with a glass surface and Digital Azure border-left.
- **Search Inputs:** Pill-shaped, high-contrast borders on focus. Icons (plane, train, car) should be thin-line (1.5px stroke).
- **Primary Buttons:** Solid Digital Azure with white text. Use `uppercase` JetBrains Mono for the label to enhance the "technical" feel.
- **Travel Cards:** Horizontal for flights/trains. Left section contains the carrier logo; center contains a "Route Line" (dot-to-dot) in Neo-Mint; right section contains pricing in high-contrast white.
- **Interactive Chips:** Used for selecting travel modes. The active state should have an "underglow" effect (a soft azure shadow underneath the chip).
- **Iconography:** Custom thin-stroke icons (20px base). Use the Digital Azure for the icon itself when the mode is active.