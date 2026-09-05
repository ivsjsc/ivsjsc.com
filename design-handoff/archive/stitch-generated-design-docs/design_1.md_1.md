# IVS JSC Corporate Website — DESIGN.md

> **Status:** Canonical Design Specification  
> **Project:** IVS JSC Corporate Portal System  
> **Domain:** https://ivsjsc.com  
> **Primary use:** Stitch → Antigravity → Production implementation  
> **Design authority:** This file is the single source of truth for visual language, layout, responsive behavior, component rules, interaction states, and factual-integrity constraints.

---

## 1. Purpose

`ivsjsc.com` is the official **corporate / master-brand website** of IVS JSC.

It is **not**:

- a duplicate of IVS Academy;
- a duplicate of IVS Tech;
- a SaaS sales landing page;
- a pricing website;
- a service catalog;
- an investor-relations website unless verified corporate information is later supplied.

The website must answer five questions clearly:

1. Who is IVS JSC?
2. What business areas does IVS operate in?
3. What brands, platforms, products, and initiatives belong to the IVS ecosystem?
4. What capabilities and real-world work can IVS demonstrate?
5. Where should a visitor go next: IVS Academy, IVS Tech, partnership, careers, or corporate contact?

---

# 2. Brand Architecture

## 2.1 Master hierarchy

```text
IVS JSC
Corporate / Master Brand
https://ivsjsc.com
│
├── IVS Academy
│   Education Business Unit
│   https://ivsacademy.edu.vn/
│
└── IVS Tech
    Technology Business Unit
    https://ivstech.store/
```

### Non-negotiable rule

**IVS Academy and IVS Tech are equal-level business units in the website hierarchy.**

The design must never imply that:

- IVS Academy owns IVS Tech;
- IVS Tech owns IVS Academy;
- one unit is visually subordinate to the other unless a specific page context requires emphasis.

---

# 3. Corporate Positioning

## 3.1 Primary identity

**IVS JSC**

### Primary positioning line

**Education. Technology. Digital Innovation.**

### Supporting statement

> Building practical systems that connect education, technology and modern operations.

This wording may be refined later, but the tone must remain:

- credible;
- practical;
- modern;
- institutional;
- technically capable;
- not exaggerated.

---

# 4. Brand Personality

The corporate website should feel:

- Professional
- Modern
- Minimal
- Institutional
- International-ready
- Technically competent
- Education-aware
- Enterprise-ready
- Trustworthy
- Structured
- Calm
- Evidence-oriented

Avoid:

- cyberpunk;
- neon-heavy visuals;
- excessive gradients;
- overly playful visuals;
- generic startup SaaS templates;
- fake dashboards;
- decorative complexity;
- over-animation;
- exaggerated multinational-corporation language;
- aggressive sales language;
- fake social proof.

---

# 5. Factual Integrity Rules

This section is mandatory for both Stitch and Antigravity.

## 5.1 Never invent facts

Do **not** invent or infer:

- founding year;
- registered address;
- headquarters;
- branch offices;
- legal registration number;
- phone number;
- executive names;
- board members;
- shareholders;
- investor information;
- ownership percentages;
- revenue;
- employee counts;
- client counts;
- campus counts;
- user totals;
- student totals;
- teacher totals;
- system uptime;
- API volume;
- certifications;
- ISO certificates;
- external audits;
- Deloitte claims;
- Bureau Veritas claims;
- international expansion;
- compliance certifications;
- awards;
- partnerships;
- testimonials;
- project outcomes;
- metrics;
- financial data.

## 5.2 Missing data convention

If verified information is not available:

- remove the field when possible; or
- use an explicit placeholder:

```text
[VERIFIED DATA REQUIRED]
```

For leadership:

```text
[VERIFIED LEADERSHIP DATA REQUIRED]
```

For legal company information:

```text
[VERIFIED COMPANY DATA REQUIRED]
```

For contact details:

```text
[VERIFIED CORPORATE CONTACT REQUIRED]
```

Placeholders must look like placeholders, not published facts.

---

# 6. Visual Direction

## 6.1 Overall style

Use a **premium corporate editorial** style with modern technology cues.

Reference characteristics:

- generous whitespace;
- disciplined grid;
- strong typographic hierarchy;
- minimal but deliberate accents;
- editorial section composition;
- subtle geometric or abstract visuals;
- restrained motion;
- high-quality real imagery when available;
- diagrams only when they clarify structure.

Do not imitate a typical SaaS landing page.

---

# 7. Color System

The following colors are the canonical starting palette.

## 7.1 Corporate Master Brand

| Token | Value | Usage |
|---|---|---|
| `--ivs-navy-950` | `#07111F` | Deep backgrounds, premium corporate sections |
| `--ivs-navy-900` | `#0B1730` | Header/footer dark surfaces |
| `--ivs-navy-800` | `#14213D` | Secondary dark surfaces |
| `--ivs-blue-600` | `#2563EB` | Corporate interactive accent |
| `--ivs-blue-500` | `#3B82F6` | Hover/secondary accent |
| `--ivs-blue-100` | `#DBEAFE` | Light highlight |
| `--ivs-white` | `#FFFFFF` | Main light surface |
| `--ivs-gray-50` | `#F8FAFC` | Alternate light surface |
| `--ivs-gray-100` | `#F1F5F9` | Soft section backgrounds |
| `--ivs-gray-200` | `#E2E8F0` | Borders/dividers |
| `--ivs-gray-500` | `#64748B` | Secondary text |
| `--ivs-gray-700` | `#334155` | Strong secondary text |
| `--ivs-gray-900` | `#0F172A` | Primary text on light |
| `--ivs-black` | `#020617` | Rare high-contrast use |

## 7.2 Business Unit accents

### IVS Academy

| Token | Value |
|---|---|
| `--academy-600` | `#0D9488` |
| `--academy-500` | `#14B8A6` |
| `--academy-100` | `#CCFBF1` |

### IVS Tech

| Token | Value |
|---|---|
| `--tech-600` | `#2563EB` |
| `--tech-500` | `#3B82F6` |
| `--tech-100` | `#DBEAFE` |

### Rule

Business-unit accent colors must remain **subordinate to the IVS JSC corporate palette**.

Do not theme the entire corporate site in Academy teal or Tech blue.

---

# 8. Typography

## 8.1 Font direction

Preferred characteristics:

- modern grotesk / neo-grotesk;
- strong Vietnamese support;
- highly readable at small sizes;
- professional rather than decorative.

Preferred stack:

```css
font-family:
  Inter,
  "IBM Plex Sans",
  "Noto Sans",
  system-ui,
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  sans-serif;
```

If one font family is chosen for production, use it consistently.

## 8.2 Type scale

| Role | Desktop | Mobile | Weight |
|---|---:|---:|---:|
| Display XL | 72px | 44px | 600–700 |
| Display | 56px | 38px | 600–700 |
| H1 | 48px | 34px | 600–700 |
| H2 | 38px | 30px | 600–700 |
| H3 | 28px | 24px | 600 |
| H4 | 22px | 20px | 600 |
| Body LG | 18px | 17px | 400 |
| Body | 16px | 16px | 400 |
| Body SM | 14px | 14px | 400 |
| Label | 12–13px | 12px | 600 |
| Micro | 11px | 11px | 500–600 |

## 8.3 Line height

- Display/H1: `1.05–1.15`
- H2/H3: `1.15–1.25`
- Body: `1.55–1.7`
- Labels: `1.3–1.4`

## 8.4 Text width

Long-form body copy should generally stay within:

```text
60–75 characters per line
```

Avoid full-width long paragraphs on large screens.

---

# 9. Spacing System

Use a consistent **4px base grid**.

Canonical spacing tokens:

```text
4
8
12
16
20
24
32
40
48
64
80
96
120
160
```

Preferred section spacing:

- Desktop: `96–160px`
- Tablet: `72–112px`
- Mobile: `56–80px`

Do not create arbitrary spacing values unless required by a specific component.

---

# 10. Grid System

## 10.1 Desktop — 1440px

Recommended content container:

```text
max-width: 1200–1280px
```

Grid:

```text
12 columns
24–32px gutters
```

## 10.2 Tablet — 768px

Grid:

```text
8 columns
20–24px gutters
```

## 10.3 Mobile — 390px

Grid:

```text
4 columns
16–20px side padding
```

Do not make content touch viewport edges.

---

# 11. Border Radius

Canonical radii:

| Token | Value |
|---|---:|
| `radius-sm` | 6px |
| `radius-md` | 10px |
| `radius-lg` | 16px |
| `radius-xl` | 24px |
| `radius-pill` | 999px |

Corporate cards should usually use:

```text
10–16px
```

Avoid excessively rounded “app-style” surfaces throughout the corporate website.

---

# 12. Borders & Elevation

## 12.1 Borders

Default light border:

```text
1px solid #E2E8F0
```

Dark surfaces:

```text
1px solid rgba(255,255,255,0.10)
```

## 12.2 Shadows

Use shadows sparingly.

Preferred:

```css
0 1px 2px rgba(2, 6, 23, 0.04)
0 8px 24px rgba(2, 6, 23, 0.06)
0 20px 50px rgba(2, 6, 23, 0.08)
```

Avoid deep floating-card shadows on every section.

---

# 13. Motion System

Motion must be subtle and optional.

## 13.1 Timing

```text
Fast: 120–160ms
Normal: 180–240ms
Slow: 300–450ms
```

## 13.2 Easing

Prefer:

```css
cubic-bezier(0.2, 0.8, 0.2, 1)
```

## 13.3 Allowed motion

- underline transitions;
- button hover;
- subtle card lift;
- image reveal;
- section fade;
- navigation drawer;
- accordion/tabs;
- filter transitions.

Avoid:

- parallax-heavy hero;
- infinite decorative motion;
- background particle systems;
- excessive scroll-trigger animations.

Respect:

```css
@media (prefers-reduced-motion: reduce)
```

---

# 14. Responsive Breakpoints

Canonical design targets:

```text
Mobile: 320–767px
Tablet: 768–1199px
Desktop: >=1200px
```

Primary design review sizes:

```text
390px
768px
1440px
```

---

# 15. Header

## 15.1 Desktop Header

Structure:

```text
IVS Logo

About
Businesses
Ecosystem
Impact
News
Careers

Search
VI / EN
Contact IVS
```

Desktop navigation visible at `>=1200px`.

## 15.2 Mobile Header

Structure:

```text
IVS Logo
Language
Search
Hamburger
```

Hamburger opens a drawer/full-screen navigation.

## 15.3 Mobile Drawer

Navigation:

```text
About

Businesses
  IVS Academy
  IVS Tech

Ecosystem
Impact
News
Careers
Contact
```

Required states:

- closed;
- open;
- submenu open;
- keyboard focus;
- active route.

---

# 16. Footer

Footer should be corporate, restrained, and consistent across all routes.

Recommended structure:

```text
IVS JSC
Short corporate statement

Corporate
- About
- Businesses
- Ecosystem
- Impact

Resources
- News
- Careers
- Contact

Businesses
- IVS Academy
- IVS Tech

Legal
- Privacy
- Terms
- Corporate Information

Language
Social links
Copyright
```

Do not use IVS Academy contact information as the corporate default unless explicitly verified and approved.

---

# 17. Buttons

## 17.1 Primary

Use for one main action per section.

Style:

- solid corporate navy or blue;
- high contrast;
- visible focus ring.

## 17.2 Secondary

- outline or subtle surface;
- same height as primary.

## 17.3 Ghost

Use for low-priority actions.

## 17.4 External Link

Must visibly indicate external navigation where appropriate.

### Button sizing

Minimum height:

```text
44px
```

Preferred desktop:

```text
44–48px
```

Preferred mobile:

```text
48px
```

---

# 18. Links

Links must have at least one non-color affordance in long-form text:

- underline;
- icon;
- hover/focus treatment.

Never rely only on subtle color differences.

---

# 19. Core Components

All screens must reuse canonical components.

Required:

```text
Header
Desktop Navigation
Mobile Header
Mobile Drawer
Footer
Language Switcher
Search Trigger
Breadcrumb
Section Header
Corporate Hero
Business Unit Card
Capability Card
Ecosystem Card
Case Study Card
Article Card
Career Card
CTA Block
Tabs
Filters
Pagination
Form Field
Select
Textarea
Checkbox
Radio
Empty State
Loading State
Success State
Error State
404 State
```

Do not create route-specific duplicates unless necessary.

---

# 20. Component States

For every interactive component, design:

```text
Default
Hover
Focus
Active
Disabled
Error
Success (when applicable)
Loading (when applicable)
```

Focus must be visible.

Recommended focus pattern:

```css
outline: 2px solid #2563EB;
outline-offset: 2px;
```

---

# 21. Forms

## 21.1 Required qualities

- visible labels;
- no placeholder-only forms;
- helper text when necessary;
- clear required-field indication;
- inline error messages;
- success confirmation;
- mobile-friendly field sizing.

## 21.2 Corporate inquiry routing

Contact categories:

```text
Corporate Enquiry
Education
Technology
Partnership
Media
Careers
```

Routing:

```text
Education → IVS Academy
Technology → IVS Tech
Corporate → IVS JSC
```

---

# 22. Images & Media

Prefer:

1. verified real IVS imagery;
2. real project/product screenshots;
3. high-quality abstract corporate imagery;
4. carefully selected editorial stock only when necessary.

Avoid:

- generic handshakes;
- fake executive portraits;
- fake office photos;
- fake buildings;
- fake awards;
- generic AI robots;
- excessive device mockups.

Images should have meaningful alt text where content-bearing.

---

# 23. Icons

Preferred style:

- outline or restrained duotone;
- consistent stroke;
- simple geometric language.

Avoid mixing multiple unrelated icon packs.

---

# 24. Page Inventory

Exactly one canonical design per route/template.

```text
01_homepage
02_about
03_businesses
04_business_ivs_academy
05_business_ivs_tech
06_ecosystem
07_ecosystem_detail
08_impact
09_case_study_detail
10_newsroom
11_news_article
12_careers
13_job_detail
14_contact
15_corporate_information
16_search
17_404
18_legal
19_mobile_navigation
20_component_library
```

Do not create:

```text
v2
new
final
final-final
corrected
latest
copy
```

If a revision is approved, it replaces the canonical design.

---

# 25. Homepage Specification

Homepage should contain approximately eight major sections.

## 25.1 Hero

```text
IVS JSC

Education. Technology. Digital Innovation.

Building practical systems that connect education,
technology and modern operations.
```

CTA:

```text
Explore IVS
Our Businesses
```

Do not use:

- pricing;
- dashboard simulation;
- quote calculator;
- fake metrics.

## 25.2 Who We Are

Short corporate introduction.

## 25.3 Our Businesses

Two equal panels:

### IVS Academy

```text
EDUCATION

Education programs, teachers and institutional solutions.

Visit IVS Academy →
```

### IVS Tech

```text
TECHNOLOGY

Software, AI, digital infrastructure and automation.

Visit IVS Tech →
```

## 25.4 Capabilities

```text
Education Solutions
EdTech Platforms
Software Engineering
AI & Automation
Cloud & Digital Infrastructure
Digital Transformation
```

## 25.5 Ecosystem Preview

Curated, not exhaustive.

## 25.6 Selected Impact

Use qualitative outcome wording when verified metrics are unavailable.

## 25.7 News & Insights

Categories:

```text
Corporate
Education
Technology
Research
Product Updates
Community
```

## 25.8 Corporate CTA

```text
Partner with IVS

Business Enquiries
Partnership
Careers
Corporate Contact
```

---

# 26. About Page

Recommended sections:

```text
Who We Are
Vision
Mission
Core Values
Operating Philosophy
Business Structure
Business Units
Milestones
Leadership
Corporate Information
```

Do not show certification badges unless verified.

---

# 27. Businesses Page

Show IVS Academy and IVS Tech as equal peers.

No fake:

- portfolio share;
- revenue contribution;
- staff count;
- geographic coverage.

---

# 28. IVS Academy Detail

Corporate summary only.

Sections:

```text
Overview
Who It Serves
Core Education Areas
Education Programs
Teacher Solutions
Education Operations
EdTech Relationship
Selected Initiatives
Related Platforms
Visit IVS Academy
```

External CTA:

https://ivsacademy.edu.vn/

---

# 29. IVS Tech Detail

Corporate summary only.

Sections:

```text
Overview
Who It Serves
Software Engineering
AI & Automation
Digital Platforms
Cloud & Infrastructure
Selected Products
Selected Work
Visit IVS Tech
```

External CTA:

https://ivstech.store/

---

# 30. Ecosystem

## 30.1 Filters

```text
All
Business Units
Products
Platforms
Projects
Ventures
Partners
```

## 30.2 Entity model

Each card/detail should support:

```text
Name
Type
Related Business Unit
Short Description
Status
Website
```

No fake ownership percentages.

---

# 31. Impact / Case Studies

Index filters:

```text
Education
Technology
Digital Platforms
Community
```

Case study structure:

```text
Context
Challenge
IVS Approach
Solution
Capabilities Used
Implementation
Outcome
Related Business Unit
Related Platform
```

No invented testimonials.

---

# 32. Newsroom

Required:

```text
Featured Story
Latest News
Category Filter
Search
Year Archive
```

Article page:

```text
Breadcrumb
Category
Title
Summary
Date
Author
Hero Media
Body
Pull Quote
Related Articles
Share Actions
```

---

# 33. Careers

Required:

```text
Why IVS
Work Areas
Open Roles
Internships
Recruitment Process
Working Principles
```

Work areas:

```text
Education
Software Engineering
AI
Operations
Business Development
Research
Internships
```

Do not invent employee testimonials.

---

# 34. Contact

Primary contact categories:

```text
Corporate Enquiry
Education
Technology
Partnership
Media
Careers
```

Do not invent corporate phone numbers or office addresses.

---

# 35. Corporate Information

Possible fields:

```text
Legal Company Name
Business Registration
Registered Address
Corporate Email
Official Websites
Business Units
```

Missing fields must use explicit verification placeholders.

---

# 36. Search

Search across:

```text
Pages
Businesses
Ecosystem
Case Studies
News
Careers
```

Required states:

- default;
- results;
- no results;
- empty query;
- loading.

---

# 37. 404

Simple corporate presentation.

CTA:

```text
Return Home
Explore Businesses
```

---

# 38. Legal Templates

Provide clean layouts for:

```text
Privacy Policy
Terms of Use
Corporate Notices
```

Do not invent final legal wording.

---

# 39. Accessibility

Target:

**WCAG 2.2 AA**

Required:

- semantic headings;
- logical tab order;
- visible focus states;
- minimum touch targets;
- appropriate labels;
- sufficient contrast;
- reduced-motion support;
- keyboard-accessible navigation;
- descriptive link text;
- meaningful alt text;
- no color-only status communication.

Minimum touch target:

```text
44 × 44px
```

Preferred mobile:

```text
48 × 48px
```

---

# 40. Content Rules

## 40.1 Corporate copy

Preferred sentence style:

- concise;
- evidence-oriented;
- specific;
- business-focused.

Avoid:

- “world-class” without proof;
- “leading” without evidence;
- “revolutionary”;
- “best-in-class”;
- “number one”;
- “global leader”;
- excessive “enterprise-grade” repetition.

## 40.2 Language

The website is bilingual:

```text
Vietnamese: /
English: /en/
```

Do not use client-side machine translation as the content architecture.

---

# 41. SEO-Aware Design Rules

Design must support:

- one H1 per page;
- breadcrumb on nested routes;
- visible text titles;
- semantic article structure;
- author/date/category presentation;
- canonical route logic;
- localized metadata;
- localized navigation;
- schema-compatible content.

Design must not require important text to be embedded inside raster images.

---

# 42. Performance-Aware Design Rules

Avoid:

- autoplay video hero by default;
- oversized background video;
- multi-megabyte image grids above the fold;
- complex animated canvases;
- excessive webfont weights;
- excessive JavaScript-only interactions.

Design targets should allow implementation to reach:

```text
Lighthouse Performance >= 95
Accessibility >= 95
Best Practices >= 95
SEO >= 95
```

---

# 43. Design Handoff Rules

Stitch must treat this file as canonical.

Antigravity must implement from the approved Stitch designs while following this file.

If a Stitch screen conflicts with this specification:

1. determine whether the screen is an older design;
2. normalize it to this specification;
3. do not introduce another local style.

If production implementation requires a change:

- update this file first when the change affects a global design rule.

---

# 44. Recommended Export Structure

```text
ivs-jsc-corporate/
│
├── docs/
│   └── DESIGN.md
│
├── screens/
│   ├── 01_homepage/
│   ├── 02_about/
│   ├── 03_businesses/
│   ├── 04_business_ivs_academy/
│   ├── 05_business_ivs_tech/
│   ├── 06_ecosystem/
│   ├── 07_ecosystem_detail/
│   ├── 08_impact/
│   ├── 09_case_study_detail/
│   ├── 10_newsroom/
│   ├── 11_news_article/
│   ├── 12_careers/
│   ├── 13_job_detail/
│   ├── 14_contact/
│   ├── 15_corporate_information/
│   ├── 16_search/
│   ├── 17_404/
│   ├── 18_legal/
│   ├── 19_mobile_navigation/
│   └── 20_component_library/
│
├── assets/
│   ├── logos/
│   ├── icons/
│   ├── images/
│   └── illustrations/
│
└── archive/
```

---

# 45. Acceptance Checklist

A design handoff is considered complete only when:

## Brand

- [ ] IVS JSC is clearly the master brand.
- [ ] IVS Academy and IVS Tech are equal-level business units.
- [ ] Academy and Tech accents do not overpower the corporate brand.

## Factual integrity

- [ ] No fake executive data.
- [ ] No fake board data.
- [ ] No fake ISO certifications.
- [ ] No fake audits.
- [ ] No fake headquarters.
- [ ] No fake phone numbers.
- [ ] No fake ownership percentages.
- [ ] No fake investors.
- [ ] No fake operational metrics.
- [ ] No fake social proof.

## Screens

- [ ] 01 Homepage
- [ ] 02 About
- [ ] 03 Businesses
- [ ] 04 IVS Academy
- [ ] 05 IVS Tech
- [ ] 06 Ecosystem
- [ ] 07 Ecosystem Detail
- [ ] 08 Impact
- [ ] 09 Case Study Detail
- [ ] 10 Newsroom
- [ ] 11 News Article
- [ ] 12 Careers
- [ ] 13 Job Detail
- [ ] 14 Contact
- [ ] 15 Corporate Information
- [ ] 16 Search
- [ ] 17 404
- [ ] 18 Legal
- [ ] 19 Mobile Navigation
- [ ] 20 Component Library

## Responsive

- [ ] 390px critical variants
- [ ] 768px critical variants
- [ ] 1440px critical variants
- [ ] Mobile navigation is complete

## Design system

- [ ] One canonical color system
- [ ] One canonical typography system
- [ ] One canonical spacing system
- [ ] One canonical radius system
- [ ] One canonical motion system
- [ ] Shared components
- [ ] Interaction states
- [ ] Accessibility states

---

# 46. Instruction for Stitch

Before generating or modifying any screen:

> **Read and follow `DESIGN.md`. `DESIGN.md` is the canonical visual, interaction, responsive, brand-architecture, and factual-integrity specification. Preserve approved layouts where they already comply. If an existing screen conflicts with `DESIGN.md`, normalize that screen to this specification rather than introducing a new local style or alternate version. Do not invent corporate facts.**

---

# 47. Instruction for Antigravity

When converting approved Stitch designs into production code:

> **Treat `DESIGN.md` as the global design contract and the approved Stitch screens as route-level visual specifications. Do not redesign the site, invent new tokens, introduce route-specific styling systems, or duplicate components without a validated reason.**

---

# 48. Final Principle

The objective is not to make IVS look artificially large.

The objective is to make IVS look:

**clear, credible, capable, modern, structured, and ready to grow.**
