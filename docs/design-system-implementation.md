# Design System Implementation Specification

> **Document Status:** Complete (Phase 0 Design System Architecture)  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Canonical Design Authority:** `./design-handoff/docs/DESIGN.md`  
> **Visual Reference Screen:** `screens/20_component_library/screen.png`  
> **Lead Architect:** Lead Solutions Architect & Front-End Systems Lead  

---

## 1. Design System Authority & Philosophy

As mandated by `./design-handoff/docs/DESIGN.md`, the design system adheres to a **premium corporate editorial** style with modern technology cues:
- Disciplined 4pt base grid with generous whitespace.
- Strong typographic hierarchy using modern neo-grotesk fonts with comprehensive Vietnamese diacritics.
- Corporate authority: Master navy/blue corporate palette dominates; Academy teal and Tech blue accents remain strictly subordinate.
- WCAG 2.2 AA accessibility: Minimum 44px (mobile 48px) touch targets, high contrast ratios, and visible 2px focus indicators.
- **Normalization Rule:** Raw Stitch HTML generated material design token fragments (e.g. `surface-container-highest`, `on-tertiary-container`). These must be normalized into clean, maintainable Tailwind CSS configuration tokens mapped directly to `DESIGN.md`.

---

## 2. Canonical Design Tokens

### 2.1 Color Palette & CSS Variables

```css
:root {
  /* Corporate Master Brand */
  --ivs-navy-950: #07111F;   /* Deep backgrounds, hero sections */
  --ivs-navy-900: #0B1730;   /* Header / dark surfaces */
  --ivs-navy-800: #14213D;   /* Secondary dark surfaces */
  --ivs-blue-600: #2563EB;   /* Primary corporate interactive accent */
  --ivs-blue-500: #3B82F6;   /* Hover / secondary accent */
  --ivs-blue-100: #DBEAFE;   /* Light highlight tint */
  --ivs-white:    #FFFFFF;   /* Pure white card and page surfaces */
  --ivs-gray-50:  #F8FAFC;   /* Main page background */
  --ivs-gray-100: #F1F5F9;   /* Soft section backgrounds */
  --ivs-gray-200: #E2E8F0;   /* Light borders & dividers */
  --ivs-gray-500: #64748B;   /* Secondary metadata text */
  --ivs-gray-700: #334155;   /* Strong body text */
  --ivs-gray-900: #0F172A;   /* Primary headings on light surfaces */
  --ivs-black:    #020617;   /* High-contrast black */

  /* Business Unit Accents (Subordinate) */
  --academy-600:  #0D9488;   /* IVS Academy primary brand teal */
  --academy-500:  #14B8A6;   /* IVS Academy hover teal */
  --academy-100:  #CCFBF1;   /* IVS Academy background tint */
  
  --tech-600:     #2563EB;   /* IVS Tech primary brand blue */
  --tech-500:     #3B82F6;   /* IVS Tech hover blue */
  --tech-100:     #DBEAFE;   /* IVS Tech background tint */

  /* Semantic Feedback Tokens */
  --success-600:  #059669;
  --success-100:  #D1FAE5;
  --error-600:    #DC2626;
  --error-100:    #FEE2E2;
  --warning-600:  #D97706;
  --warning-100:  #FEF3C7;
}
```

### 2.2 Typography Hierarchy

```css
font-family:
  Inter,
  "Plus Jakarta Sans",
  "Manrope",
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  sans-serif;
```

Monospace metadata font for registry tags, timestamps, and statutory tokens:
```css
font-family: "Courier Prime", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
```

| Type Role | Desktop Size | Mobile Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| **Display XL** | `72px` (4.5rem) | `44px` (2.75rem) | 700 (Bold) | 1.05 | -0.03em |
| **Display** | `56px` (3.5rem) | `38px` (2.375rem) | 700 (Bold) | 1.10 | -0.025em |
| **H1** | `48px` (3rem) | `34px` (2.125rem) | 700 (Bold) | 1.15 | -0.02em |
| **H2** | `38px` (2.375rem) | `30px` (1.875rem) | 700 (Bold) | 1.20 | -0.015em |
| **H3** | `28px` (1.75rem) | `24px` (1.5rem) | 600 (Semibold) | 1.25 | -0.01em |
| **H4** | `22px` (1.375rem) | `20px` (1.25rem) | 600 (Semibold) | 1.30 | 0em |
| **Body LG** | `18px` (1.125rem) | `17px` (1.0625rem) | 400 (Regular) | 1.60 | -0.005em |
| **Body MD** | `16px` (1rem) | `16px` (1rem) | 400 (Regular) | 1.65 | 0em |
| **Body SM** | `14px` (0.875rem) | `14px` (0.875rem) | 400 (Regular) | 1.55 | 0.005em |
| **Label MD** | `13px` (0.8125rem) | `12px` (0.75rem) | 600 (Semibold) | 1.35 | 0.01em |
| **Micro / Mono**| `11px` (0.6875rem) | `11px` (0.6875rem) | 500 / 700 | 1.20 | 0.05em |

### 2.3 4pt Spacing Scale & Container Grid

Spacing tokens strictly adhere to multiples of 4px:
`4px (space-1)`, `8px (space-2)`, `12px (space-3)`, `16px (space-4)`, `20px (space-5)`, `24px (space-6)`, `32px (space-8)`, `40px (space-10)`, `48px (space-12)`, `64px (space-16)`, `80px (space-20)`, `96px (space-24)`, `120px (space-30)`, `160px (space-40)`.

- **Desktop (>= 1200px):** 12-column grid, max container width `1280px`, 24–32px gutters. Section padding: 96–160px.
- **Tablet (768–1199px):** 8-column grid, 20–24px gutters. Section padding: 72–112px.
- **Mobile (320–767px):** 4-column grid, 16–20px side margins. Section padding: 56–80px.

### 2.4 Border Radii & Elevation

- `radius-sm`: `6px` (Buttons, tags, badges, input fields)
- `radius-md`: `10px` (Cards, dropdowns, utility containers)
- `radius-lg`: `16px` (Large cards, feature sections, modal dialogs)
- `radius-xl`: `24px` (Major corporate panels)
- `radius-pill`: `999px` (Pills, filter chips, avatar badges)

**Elevation:**
- Level 1 (Card default): `0 1px 2px rgba(2, 6, 23, 0.04), 0 1px 3px rgba(2, 6, 23, 0.02)`
- Level 2 (Card hover / dropdown): `0 8px 24px rgba(2, 6, 23, 0.06)`
- Level 3 (Modal / drawer): `0 20px 50px rgba(2, 6, 23, 0.08)`

---

## 3. Stitch Token Normalization Mapping

| Stitch Fragment Token | Normalized Tailwind Class / CSS Variable | Production Value |
|---|---|---|
| `bg-surface-container-lowest` | `bg-white` | `#FFFFFF` |
| `bg-surface-container-low` | `bg-slate-50` / `bg-ivs-gray-50` | `#F8FAFC` |
| `bg-surface-container` | `bg-slate-100` / `bg-ivs-gray-100` | `#F1F5F9` |
| `bg-surface-container-high` | `bg-slate-200` / `bg-ivs-gray-200` | `#E2E8F0` |
| `text-on-surface` | `text-slate-900` / `text-ivs-gray-900` | `#0F172A` |
| `text-on-surface-variant` | `text-slate-500` / `text-ivs-gray-500` | `#64748B` |
| `text-secondary` | `text-blue-600` / `text-ivs-blue-600` | `#2563EB` |
| `text-on-tertiary-container` | `text-teal-600` / `text-academy-600` | `#0D9488` |
| `bg-primary-container` | `bg-navy-950` / `bg-ivs-navy-950` | `#07111F` |
| `font-metadata-mono` | `font-mono text-xs tracking-wider uppercase` | Courier Prime / monospace |

---

## 4. Reusable Component Inventory & State Matrix

Every interactive component supports 7 standard states:
1. **Default**
2. **Hover**
3. **Focus** (Visible 2px ring `#2563EB` with 2px offset)
4. **Active** (Subtle scale/elevation press)
5. **Disabled** (Opacity 40%, cursor-not-allowed)
6. **Error** (Border `#DC2626`, error message with icon)
7. **Success / Loading** (When applicable)

```text
src/components/
├── layout/
│   ├── Header.astro              (Desktop navigation, language switcher, contact CTA)
│   ├── MobileHeader.astro        (Compact top bar with search and hamburger triggers)
│   ├── MobileNavDrawer.astro     (Off-canvas drawer via semantic HTML + Vanilla JS; no React hydration)
│   ├── Footer.astro              (Institutional corporate footer with legal disclosures)
│   ├── Container.astro           (Centered content container with responsive gutters)
│   └── Section.astro             (Standardized section wrapper with 4pt padding)
│
├── ui/
│   ├── Button.astro              (Primary, Secondary Outline, Ghost, External Link)
│   ├── Badge.astro               (Entity type classification, relationship status, division tags)
│   ├── Breadcrumb.astro          (Accessible breadcrumb navigation with schema)
│   ├── SectionHeader.astro       (Overline, H2 headline, description, action link)
│   ├── Card.astro                (Standardized base card container)
│   ├── Tabs.astro                (Accessible semantic tabbed navigation)
│   ├── FilterChips.tsx           (Complex React island: interactive filter pills with query state)
│   ├── Pagination.astro          (Accessible numbered pagination controls)
│   ├── FormField.astro           (Label, helper text, error slot)
│   ├── Input.astro               (Text, email, search with validation states)
│   ├── Select.astro              (Custom styled dropdown select)
│   ├── Textarea.astro            (Multi-line text input)
│   ├── Checkbox.astro            (Custom accessible checkbox)
│   └── StatusIndicator.astro     (Live status dot: Active, Pilot, Deployed)
│
├── cards/
│   ├── BusinessUnitCard.astro    (Equal-weight card for IVS Academy and IVS Tech)
│   ├── CapabilityCard.astro      (Institutional capability card with ref tag)
│   ├── EcosystemCard.astro       (Entity card with approved entity type & relationship status badge)
│   ├── CaseStudyCard.astro       (Factual problem-approach-outcome grid; no claims derived from fake metrics)
│   ├── ArticleCard.astro         (News dispatch card with category tag & date)
│   ├── CareerCard.astro          (Job opening card with division and location)
│   └── LeadershipCard.astro      (Verified profile or pending data card)
│
└── feedback/
    ├── EmptyState.astro          (No records found notification)
    ├── LoadingSkeleton.astro     (Accessible pulsing content placeholder)
    ├── SuccessAlert.astro        (Submission confirmed notification)
    └── ErrorAlert.astro          (Inline error summary alert)
```
