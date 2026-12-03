---
name: Neumorphic Infrastructure Intelligence
colors:
  surface: '#f6f9ff'
  surface-dim: '#d5dae1'
  surface-bright: '#f6f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4fb'
  surface-container: '#e9eef5'
  surface-container-high: '#e4e9f0'
  surface-container-highest: '#dee3ea'
  on-surface: '#171c21'
  on-surface-variant: '#434655'
  inverse-surface: '#2b3136'
  inverse-on-surface: '#ecf1f8'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#006242'
  on-tertiary: '#ffffff'
  tertiary-container: '#007d55'
  on-tertiary-container: '#bdffdb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#f6f9ff'
  on-background: '#171c21'
  surface-variant: '#dee3ea'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers a tactile, highly focused administrative experience for high-stakes enterprise facility and asset tracking ("Sistem Manajemen Sarana dan Prasarana"). Designed specifically for administrative officers, facilities directors, and audit personnel, the aesthetic balances physical instrument precision with modern software ergonomics.

The visual direction centers on **Refined Enterprise Neumorphism**:
- Soft physical depth that feels molded directly out of the canvas, avoiding the low-contrast usability pitfalls of early soft UI by enforcing razor-sharp typography, deliberate structural gutters, and bold corporate blue focal points.
- Extruded, convex control surfaces distinguish interactive widgets, while sunken, concave cavities house editable inputs and data-filtering channels.
- High-density administrative information (asset tags, maintenance records, depreciation tables) remains immediately legible against calm, low-glare cool-gray foundations.
- The interface invokes composure, physical reliability, and institutional permanence.

## Colors

The palette is engineered around an integrated light model where surfaces and backdrops share identical underlying hues, relying on controlled light source dynamics rather than high-contrast background shifts.

### Palette Architecture
- **Base Canvas (`#E9EEF5`)**: A calibrated cool tinted white-gray. Prevents optical fatigue during extended inventory audits while providing a rich midtone for both pure-white highlights and slate drop shadows.
- **Primary Accent (`#2563EB`)**: Technical Royal Blue used for dominant interactive triggers, active tab states, and primary status indicators. Paired with hover state `#1D4ED8` and soft illuminated shadows (`rgba(37, 99, 235, 0.25)`).
- **Secondary Slate (`#64748B`)**: Structural markers, secondary actions, and iconography.
- **Functional Semantics**:
  - Positive/Operational: Emerald (`#10B981`)
  - Warning/Maintenance Pending: Amber (`#F59E0B`)
  - Critical/Damaged/Decommissioned: Crimson (`#EF4444`)
- **Text & Foreground Tokens**:
  - Text Primary: `#1E293B` (Slate 800) – High contrast ratio of 10.8:1 against the canvas.
  - Text Secondary: `#64748B` (Slate 500) – For column headers, secondary timestamps, and spatial labels.
  - Text Muted: `#94A3B8` (Slate 400) – For empty states, inactive toggles, and metadata hints.

## Typography

Typography uses **Plus Jakarta Sans** across all levels. Its geometric foundations, generous counters, and crisp humanist terminals counterbalance the soft, organic light modeling of neumorphic containers.

### Typographic Execution Rules
- **Numerical Alignment**: Use tabular figures (`font-variant-numeric: tabular-nums`) across asset codes, inventory counts, monetary valuations, and hardware serial numbers.
- **Hierarchy Anchors**: Titles and metrics must never rely solely on weight; pair bold headings (`700`) with slate secondary subtitles (`400`, Slate 500) to preserve instant visual scanning.
- **Restraint Over Styling**: Avoid low-contrast font colors or excessive letter-spacing tricks. Maintain Slate 800 (`#1E293B`) for any readable body string to keep accessibility uncompromised.

## Layout & Spacing

Because neumorphic elements occupy physical visual volume via dual directional shadow projections, density requires deliberate spacing:

### Layout Rhythm
- **12-Column Responsive Fluid Grid**: Admin dashboards use a 12-column layout on desktop (`>1024px`) with `1.5rem` gutters to ensure light casts between adjacent cards do not muddy into one another.
- **Breathing Zone (Card Separation)**: Keep a minimum of `1.25rem` to `1.5rem` gap between discrete extruded cards. Tightly packed or touching raised cards will break the illusion of single-source casting.
- **Breakpoints**:
  - Desktop (`≥1280px`): Sidebar fixed at `280px`, main content fluid up to `1600px` max container width with `2rem` screen margin.
  - Tablet (`768px – 1279px`): 8-column layout, sidebar collapses to floating rail (`80px`), `1.5rem` margins.
  - Mobile (`<768px`): 4-column layout, bottom navigation or drawer, `1rem` margin, raised elements shift to tighter shadow offsets to avoid clipping viewport edges.

## Elevation & Depth

Depth in this design system is driven by a unified light source positioned at top-left (-45° azimuth, 45° elevation). Surfaces do not cast drop shadows downwards; they deform smoothly from the canvas.

### 1. Raised / Convex Surface (Cards, Unpressed Buttons, Widgets)
- Used for modular dashboard cards, quick action triggers, and KPI modules.
- **Shadow Formula**:
  - Highlight (top-left): `-6px -6px 14px rgba(255, 255, 255, 0.95)`
  - Shadow (bottom-right): `6px 6px 14px rgba(166, 180, 200, 0.45)`
- **Background**: Solid `#E9EEF5` (or linear gradient `145deg, #F0F5FD, #E3E8EE` for subtle physical curvature).

### 2. Sunken / Concave Cavity (Inputs, Troughs, Search, Wells)
- Used for editable text fields, search bars, track wells, and unselected sunken switches.
- **Shadow Formula**:
  - Inset Shadow: `inset 3px 3px 6px rgba(166, 180, 200, 0.40)`
  - Inset Highlight: `inset -3px -3px 6px rgba(255, 255, 255, 0.90)`
- **Background**: Flat `#E9EEF5` or subtly darkened `#E4E9F0`.

### 3. Active / Pressed State (Tactile Depress)
- When a raised button is tapped or clicked, the exterior elevation collapses immediately into an inset state:
  - Transition duration: `150ms ease-out`
  - Cast converts to `inset 2px 2px 5px rgba(166, 180, 200, 0.45), inset -2px -2px 5px rgba(255, 255, 255, 0.85)`

### 4. Accentuated Glow (Primary Controls)
- Vibrant primary elements utilize a colored diffuse ambient aura:
  - Base: Primary blue `#2563EB`
  - Shadow: `4px 4px 12px rgba(37, 99, 235, 0.35), -2px -2px 8px rgba(255, 255, 255, 0.70)`

## Shapes

Neumorphic light simulation requires rounded corners to create soft, natural highlight transitions around element edges:

- **Primary Corners (`roundedness: 2`)**: Base radius is `0.5rem` (8px). Medium containers like popovers and drop menus use `1rem` (16px), while parent cards and operational modules scale to `1.5rem` (24px) for organic surface extrusion.
- **Pills**: Used for interactive filters, status badges, secondary buttons, and segment tab strips (`border-radius: 9999px`).
- **Inner Fields**: Inset input containers nested inside a `1.5rem` card must use between `0.75rem` (12px) and `1rem` (16px) radius to maintain concentric geometry.

## Components

### Buttons
- **Primary Action**: Pill-shaped or `0.75rem` rounded. Solid `#2563EB` with white text (`#FFFFFF`, `label-lg`). Shadow: `4px 4px 10px rgba(37, 99, 235, 0.35), -3px -3px 8px rgba(255, 255, 255, 0.9)`. On press, shifts to an inner colored depression.
- **Secondary Soft Action**: `#E9EEF5` background, Slate 800 text. Styled with classic convex raised shadows (`4px 4px 10px rgba(166, 180, 200, 0.45), -4px -4px 10px rgba(255, 255, 255, 0.95)`). Active state applies sunken inset shadows.
- **Icon Buttons**: Circular (44px × 44px) raised nodes. Slate 500 icon centered; transitions to Blue `#2563EB` icon on hover.

### Input Fields & Search Bars
- **Container**: Cavity/inset profile with `border-radius: 0.75rem` or pill (for search). Inset shadow `inset 3px 3px 6px rgba(166, 180, 200, 0.4), inset -3px -3px 6px rgba(255, 255, 255, 0.9)`.
- **Typographic Treatment**: Slate 800 value, Slate 400 placeholder.
- **Focus Indicator**: Inset shadow persists, with a crisp, low-intensity outer ring (`box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.6)`) to ensure enterprise keyboard accessibility.

### Cards & Metric Modules
- **Base Container**: Raised convex surface (`#E9EEF5`, `border-radius: 1.5rem`), standard dual shadows.
- **Metric Cards (KPIs)**: Feature an upper sub-label (Slate 500), prominent numeric readout (`headline-xl`, Slate 800), and a pill badge indicating delta/trend (e.g., `+12% Asset Utilization` in soft Emerald inset).
- **Separators**: No 1px border dividers. Use subtle negative-space gutters or shallow groove indentations (`height: 2px; box-shadow: inset 1px 1px 1px rgba(166, 180, 200, 0.3), 0 1px 1px rgba(255, 255, 255, 0.8)`).

### Asset Data Tables
- **Surrounding Frame**: Large raised card housing table controls, bulk actions, and pagination.
- **Row Rows & Data Strips**: Rather than harsh grid borders, rows sit on alternating subtle flat tiers or individual soft rounded row strips (`border-radius: 0.75rem`).
- **Table Headers**: Uppercase `label-sm` Slate 500, slight inset track baseline.
- **Status Badges**: Pill containers with sunken inset shadows:
  - Active/In-Service: Emerald text `#10B981` on soft tinted emerald cavity.
  - In Repair: Amber text `#F59E0B` on soft amber cavity.
  - Decommissioned: Danger text `#EF4444` on soft crimson cavity.

### Toggles, Checkboxes & Radio Buttons
- **Switches**: Sunken pill track (48px × 26px) with inset shadow. Raised circular knob (20px × 20px) that slides horizontally. In the active state, the track turns `#2563EB` with an inset blue tint.
- **Checkboxes & Radios**: 20px × 20px sunken concave squares/circles. When checked, display an extruded central pill checkmark or vibrant `#2563EB` pip.