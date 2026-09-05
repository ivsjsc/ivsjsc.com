# Implementation Plan & Quality Gates

> **Document Status:** Complete (Phase 0 Delivery)  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Target Production Launch:** Cloudflare Pages  
> **Lead Architect:** Lead Solutions Architect & Front-End Systems Lead  

---

## 1. Execution Roadmap Overview

Implementation follows a strict multi-phase methodology designed to ensure design fidelity, code reusability, factual integrity, accessibility, and high performance.

```text
┌─────────────────────────────────────────────────────────────────┐
│ PHASE 0: Discovery & Architecture Documentation (CURRENT)       │
│ - Repository discovery, 20-screen audit, design tokens          │
│ - Content model, security, SEO, deployment specifications       │
│ STATUS: COMPLETE & AWAITING CLIENT APPROVAL                     │
└────────────────────────────────┬────────────────────────────────┘
                                 │ Approval
┌────────────────────────────────▼────────────────────────────────┐
│ PHASE 1: Project Scaffolding & Design System Foundation         │
│ - Git init, Astro 5 + TypeScript + Tailwind CSS setup           │
│ - Design tokens configured strictly from DESIGN.md              │
│ - Global Shell: Header, Desktop Nav, Mobile Drawer, Footer      │
│ - UI Component Primitives (Buttons, Cards, Badges, Form Inputs) │
└────────────────────────────────┬────────────────────────────────┘
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│ PHASE 2: Core Static Routes & Structured Content Collections    │
│ - Zod schemas & content collections in Vietnamese & English     │
│ - 01 Homepage, 02 About, 03 Businesses, 04 Academy, 05 Tech    │
│ - 06 Ecosystem Index, 08 Impact Index, 10 Newsroom, 12 Careers  │
│ - 14 Contact, 15 Company Information, 18 Legal, 17 404          │
└────────────────────────────────┬────────────────────────────────┘
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│ PHASE 3: Dynamic Slug Routes, Bilingual Parity & Interactions   │
│ - Dynamic routes: /ecosystem/[slug], /impact/[slug],            │
│   /news/[slug], /careers/[slug]                                 │
│ - Full bilingual /en/ parity for all routes                     │
│ - Interactive islands: SearchModal, CategoryFilters, Forms      │
│ - Cloudflare API endpoints: /api/contact, /api/careers          │
└────────────────────────────────┬────────────────────────────────┘
                                 │
┌────────────────────────────────▼────────────────────────────────┐
│ PHASE 4: Quality Gate Auditing, Security Hardening & Handover   │
│ - Lighthouse audits (Perf, A11y, Best Practices, SEO >= 95)     │
│ - Multi-viewport testing (390px, 768px, 1440px)                 │
│ - Factual integrity verification (Zero fabricated claims)       │
│ - Security headers & Cloudflare Pages build validation          │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Phase Breakdown & Tasks

### Phase 0 — Discovery & Architecture (Current Phase)
- [x] Full workspace environment audit (Node v24.14.0, npm v11.9.0, Git v2.49.0).
- [x] Detailed inspection of canonical sources (`DESIGN.md`, `SCREEN_INVENTORY.md`, `ROUTE_MAP.md`, `CONTENT_POLICY.md`, `ANTIGRAVITY_MASTER_PROMPT.md`).
- [x] Complete visual and structural review of all 20 canonical Stitch screen references.
- [x] Complete content scrub and fabrication risk audit across all 20 screens.
- [x] Technical stack and architecture decisions confirmed (Astro + TypeScript + Tailwind + React islands + Cloudflare Pages).
- [x] Author 8 foundational documentation artifacts in `./docs/`.
- [x] Stop and report Phase 0 acceptance summary before code implementation.

### Phase 1 — Scaffolding & Design System Foundation
- [x] Initialize Git repository with robust `.gitignore`.
- [x] Scaffold Astro project in current workspace with TypeScript strict mode.
- [x] Install and configure Tailwind CSS mapped directly to tokens from `DESIGN.md`.
- [x] Establish global layout (`src/layouts/CorporateLayout.astro`) with metadata and SEO head slots.
- [x] Implement global navigation components adhering to static-first hierarchy:
  - `Header.astro` (Desktop >= 1200px semantic navigation)
  - `MobileHeader.astro` (< 1200px compact bar)
  - `MobileNavDrawer.astro` (Off-canvas navigation using semantic HTML and lightweight Vanilla JS; no unnecessary React hydration)
  - `Footer.astro` (Institutional master footer with division links and legal notice)
- [x] Implement reusable component primitives:
  - `Button.astro`, `Badge.astro`, `Card.astro`, `SectionHeader.astro`, `Breadcrumb.astro`, `Tabs.astro`, `Filters.astro`, `Pagination.astro`, form controls, feedback states
- [x] Implement Core Phase 1 Routes with bilingual `/en/` parity:
  - Route 01: `/` & `/en/` (Homepage — 8 canonical sections)
  - Route 02: `/about` & `/en/about` (Institutional narrative, philosophy, bifurcated structure)
  - Route 03: `/businesses` & `/en/businesses` (Equal-weight Academy and Tech showcase, portal redirects)
  - Route 04: `/businesses/ivs-academy` & `/en/businesses/ivs-academy` (Education division summary & portal link)
  - Route 05: `/businesses/ivs-tech` & `/en/businesses/ivs-tech` (Technology division summary & portal link)
  - Route 06: `/ecosystem` & `/en/ecosystem` (Directory organized by 6 approved entity types and relationship governance)
  - Route 07: `/ecosystem/[slug]` & `/en/ecosystem/[slug]` (Deep-dive detail pages for all 6 active entities)
- [x] Multi-viewport testing (390px, 768px, 1440px) verified via browser subagent.

### Phase 2 — Core Routes & Structured Content Collections
- [ ] Implement Zod content collections in `src/content/config.ts`:
  - `businesses`, `ecosystem` (with 6 approved entity types and `relationshipStatus`), `caseStudies` (no qualitative claims derived from fabricated metrics), `news`, `careers`, `companyInfo`
- [ ] Author sanitized Vietnamese and English seed content with zero fabricated claims (all unverified claims IDENTIFIED AND BLOCKED FROM PRODUCTION).
- [ ] Implement Core Routes:
  - Route 01: `/` (Homepage — 8 canonical sections)
  - Route 02: `/about` (Institutional narrative, philosophy, organogram, verified leadership)
  - Route 03: `/businesses` (Equal-weight Academy and Tech showcase, sector lookup)
  - Route 04: `/businesses/ivs-academy` (Education division corporate summary, portal redirect)
  - Route 05: `/businesses/ivs-tech` (Technology division corporate summary, store redirect)
  - Route 06: `/ecosystem` (Directory organized by 6 approved entity types and relationship status)
  - Route 08: `/impact` (Case studies directory; zero qualitative claims derived from fabricated metrics)
  - Route 10: `/news` (Corporate newsroom & dispatches)
  - Route 12: `/careers` (Working principles, work areas, open roles registry)
  - Route 14: `/contact` (Inquiry routing architecture, configuration-driven destination with `[VERIFIED CORPORATE CONTACT REQUIRED]` fallback; form disabled if recipient unconfigured)
  - Route 15: `/company-information` (Statutory registry matrix with explicit fallback tokens)
  - Route 17: `404.astro` (Custom institutional error page)
  - Route 18: `/privacy`, `/terms`, `/notices` (Statutory policy templates)

### Phase 3 — Dynamic Slugs, Bilingual Parity & Interactive Islands
- [ ] Implement dynamic detail pages:
  - `/ecosystem/[slug]` (Deep-dive on entities with explicit classification and relationship status)
  - `/impact/[slug]` (Case study problem-solution-qualitative outcome; no claims inferred from fake metrics)
  - `/news/[slug]` (Article view with structured typography, pull quotes, share action)
  - `/careers/[slug]` (Position specifications and application form)
- [ ] Build full `/en/` route parity across all pages and slugs using Astro i18n routing.
- [ ] Implement interactive search island (`SearchModal.tsx`) querying client-side static index.
- [ ] Implement directory filter islands (`EcosystemFilter.tsx`, `NewsFilter.tsx`) with state synchronization.
- [ ] Implement accessible form islands (`ContactForm.tsx`, `JobApplicationForm.tsx`) with client validation, Turnstile support, and disabled state if destination unconfigured.
- [ ] Create Cloudflare Pages Function endpoints (`functions/api/contact.ts`, `functions/api/careers.ts`) adhering to strict conditional rule: enabled only if verified destination is configured, otherwise disabled/config-required (zero unvalidated persistence).

### Phase 4 — Quality Gate Auditing & Cloudflare Deployment
- [ ] Run full typecheck (`astro check` / `tsc --noEmit`) — MUST PASS WITH ZERO ERRORS.
- [ ] Run production build (`astro build`) — MUST GENERATE STATIC ASSETS CLEANLY.
- [ ] Verify multi-device responsive rendering (390px, 768px, 1440px) via browser subagent.
- [ ] Run automated Lighthouse accessibility and performance audits.
- [ ] Conduct final content scrub: verify zero fabricated names, ISO assertions, fake mailboxes, or metrics.
- [ ] Validate Cloudflare `_headers` (CSP, HSTS) and `_redirects` (`www` to root).
- [ ] Produce final audit reports and handover documentation.

---

## 3. Strict Quality Gates Table

Every gate must achieve `PASS` status before production sign-off:

| Quality Gate | Pass Criteria | Validation Method |
|---|---|---|
| **GATE 1: BUILD** | Zero compile errors, zero missing assets, clean static bundle. | `npm run build` |
| **GATE 2: TYPECHECK** | Zero TypeScript errors across all `.astro`, `.ts`, `.tsx` files. | `npx astro check` |
| **GATE 3: 20 REFERENCES** | All 20 canonical designs reviewed and mapped to components. | Manual & Architecture check |
| **GATE 4: RESPONSIVE** | Pixel-perfect layout at 390px, 768px, and 1440px viewports. | Automated browser subagent |
| **GATE 5: ACCESSIBILITY** | WCAG 2.2 AA compliant, visible focus rings, aria-labels, touch >= 44px. | axe-core + Lighthouse (score >= 95) |
| **GATE 6: SEO & I18N** | Canonical URLs, bidirectional hreflang, valid sitemap.xml, robots.txt. | Automated audit script |
| **GATE 7: STRUCTURED DATA** | Schema.org JSON-LD valid with ZERO unverified facts or unverified mailboxes. | Google Rich Results validator |
| **GATE 8: SECURITY HEADERS** | Strict CSP, HSTS, X-Content-Type-Options, Referrer-Policy configured (PLANNED in Phase 0; enforced in Phase 4). | Cloudflare `_headers` inspection |
| **GATE 9: FORMS & API** | Client validation, rate limiting, Turnstile ready; strict conditional delivery (enabled only if verified destination is configured; zero unvalidated persistence). | Automated API test payload |
| **GATE 10: FACTUAL INTEGRITY** | Zero fabricated names, ISO claims, fake audits, fake mailboxes, or claims derived from fake metrics published; all unverified items identified and blocked. | Content Policy Automated Regex Scan |
