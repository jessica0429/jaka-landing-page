---
name: Industrial Precision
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
  on-surface-variant: '#5b403e'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#8f706d'
  outline-variant: '#e3beba'
  surface-tint: '#b81e23'
  primary: '#9d0013'
  on-primary: '#ffffff'
  primary-container: '#c02428'
  on-primary-container: '#ffd8d4'
  inverse-primary: '#ffb3ad'
  secondary: '#5d5e61'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e5'
  on-secondary-container: '#636467'
  tertiary: '#4a4c4d'
  on-tertiary: '#ffffff'
  tertiary-container: '#626465'
  on-tertiary-container: '#e0e1e2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930012'
  secondary-fixed: '#e2e2e5'
  secondary-fixed-dim: '#c6c6c9'
  on-secondary-fixed: '#1a1c1e'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#e1e3e4'
  tertiary-fixed-dim: '#c5c7c8'
  on-tertiary-fixed: '#191c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Pretendard
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Pretendard
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Pretendard
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Pretendard
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Pretendard
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Pretendard
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Pretendard
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  caption:
    fontFamily: Pretendard
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 48px
  section-padding: 80px
---

## Brand & Style

The design system is engineered for the industrial automation and robotics sector. It balances high-performance utility with professional approachability. The brand personality is authoritative, reliable, and technologically advanced, targeting enterprise decision-makers and factory floor managers who prioritize efficiency and safety.

The visual style is **Corporate / Modern** with a focus on high-density information architecture. It utilizes clean lines, a disciplined grid, and purposeful use of color to guide the user through complex technical workflows. The aesthetic is "Industrial Minimalist"—stripping away decorative elements in favor of clarity and functional precision.

## Colors

The palette is anchored by a high-visibility primary red, signaling action and precision—reminiscent of industrial safety and branding standards.

- **Primary (#c02428):** Used for critical calls to action, active states, and brand-defining accents.
- **Secondary (#1a1c1e):** A deep charcoal used for dark backgrounds, headers, and high-contrast typography.
- **Tertiary (#f8f9fa):** A cool off-white for section backgrounds and surface layering to prevent visual fatigue.
- **Neutral (#64748b):** Used for secondary text, icons, and borders to maintain a professional hierarchy.

## Typography

The design system utilizes **Pretendard** across all levels. This variable typeface is chosen for its exceptional legibility in bilingual (Korean/English) technical environments and its clean, neo-grotesque structure that fits the industrial aesthetic.

Typographic hierarchy is achieved through significant weight shifts rather than color. Headlines use Bold or SemiBold weights to anchor sections, while body text maintains a generous line height for readability. For display text on dark backgrounds, slight negative letter-spacing is applied to maintain visual density.

## Layout & Spacing

This design system uses a **Fixed Grid** model for desktop to ensure technical diagrams and data tables remain predictable. 

- **Desktop (1200px+):** 12-column grid with 24px gutters. Content is centered with large outer margins.
- **Tablet (768px - 1199px):** 8-column fluid grid with 20px gutters.
- **Mobile (<767px):** 4-column fluid grid with 16px margins.

The spacing rhythm follows an 8px base unit. Section-level vertical padding is generous (80px) to provide "breathing room" between dense blocks of technical specifications.

## Elevation & Depth

Depth is conveyed through **Tonal Layers** and crisp, low-opacity outlines rather than heavy shadows.

- **Surface 0:** The main background (#ffffff or #f8f9fa).
- **Surface 1:** Container cards with a 1px border (#e2e8f0).
- **Active State:** A subtle, ultra-diffused shadow (0px 4px 12px rgba(0,0,0,0.05)) is used only for interactive elements like cards or buttons to indicate hover.
- **Dividers:** 1px solid lines using #e2e8f0 are used to separate content within lists and forms, maintaining a flat, architectural feel.

## Shapes

The shape language is **Soft (0.25rem)**. This slight rounding takes the "edge" off the industrial aesthetic, making the interface feel modern and safe without becoming "bubbly" or consumer-grade.

- Small elements (checkboxes, tags): 4px radius.
- Medium elements (buttons, inputs): 4px radius.
- Large elements (cards, containers): 8px radius.
- Exceptions: Image thumbnails within grids may use a slightly larger 12px radius to contrast with the rigid grid.

## Components

### Buttons
- **Primary:** Solid #c02428 background, white text. No gradient. High-contrast hover state (darker red).
- **Secondary:** Outline 1px #1a1c1e, dark text.
- **Ghost:** No background, #64748b text, appears on hover.

### Input Fields
- Structured with a 1px border.
- Active state uses a 1px #c02428 border and a subtle light-red inner glow.
- Labels sit above the field in `label-md` weight.

### Cards
- White background with a 1px #e2e8f0 border. 
- Content within cards follows the 8px spacing unit.

### Lists & Accordions
- Use thin horizontal dividers.
- Icons are monolinear and consistent in stroke weight (1.5px) to match the typography's clean lines.

### Chips & Badges
- Used for status (e.g., "In Progress," "Certified"). 
- Rectangular with 4px corners, utilizing muted background tints of the status color with high-contrast text.