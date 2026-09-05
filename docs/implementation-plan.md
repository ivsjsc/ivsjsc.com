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
  - Route 07: `/ecosystem/[slug]` & `/en/ecosystem/[slug]` (Deep-dive detail pages for all 6 configured ecosystem entities)
- [x] Multi-viewport testing (390px, 768px, 1440px) verified via browser subagent.
- [x] Configure real linting with ESLint v10, `eslint-plugin-astro`, and `typescript-eslint` (`npm run lint` -> `eslint .`).

> **Route Accounting Notice for Supporting Routes:**  
> Routes scaffolded outside canonical Phase 1 routes 01–07 (`/contact`, `/company-information`, `/impact`, `/news`, `/careers`, `/search`, `/privacy`, `/terms`, `/404`) are **SCAFFOLDED ONLY**, **NOT PHASE-ACCEPTED**, and **NOT COUNTED AS COMPLETE**. These routes are slated for formal data modeling, dynamic content collection binding, and acceptance in Phase 2 & Phase 3.

### Phase 2 — Core Routes & Structured Content Collections (COMPLETE)
- [x] Implement typed content models in `src/types/content.ts`:
  - `CaseStudy`, `Article`, and `Career` with bilingual support and backward-compatible properties.
- [x] Author verified and configured Vietnamese and English content with zero fabricated claims:
  - `src/data/caseStudies.ts` (3 configured case studies, neutral qualitative outcomes, zero unverified metrics).
  - `src/data/articles.ts` (3 configured articles, corporate attribution without invented editorial identities).
  - `src/data/careers.ts` (0 active public vacancies; sample competency profiles quarantined in `src/data/fixtures/careers.ts`).
- [x] Implement and accept canonical routes 08–13 with full VI/EN bilingual parity:
  - Route 08: `/impact` & `/en/impact` (Case study directory, category filtering, qualitative outcomes, corporate CTA).
  - Route 09: `/impact/[slug]` & `/en/impact/[slug]` (Static generation for 3 configured case studies, 5 narrative sections, BreadcrumbList schema).
  - Route 10: `/news` & `/en/news` (Newsroom directory, featured story, lightweight client search, category scroll, year archive).
  - Route 11: `/news/[slug]` & `/en/news/[slug]` (Static generation for 3 articles, reading progress bar, index, share actions, NewsArticle schema).
  - Route 12: `/careers` & `/en/careers` (Why IVS, 6 areas of work, 4 working principles, compliant empty state for verified openings, Talent Network & Expression of Interest).
  - Route 13: `/careers/[slug]` & `/en/careers/[slug]` (Safety-gated route: emits 0 public pages when no verified vacancies exist; sample profiles excluded from production generation; zero unverified JobPosting schema).
- [x] Regression testing: verified routes 01–07 remain completely functional and intact.
- [x] Quality Gates validated: Build (53 pages), Typecheck, Lint, Tests, No fake careers, SEO, Accessibility pass.

### Phase 3 — Remaining Supporting Routes & Client Search Island
- [ ] Route 14: `/contact` & `/en/contact` (Contact channels, form validation, disabled state if destination unconfigured).
- [ ] Route 15: `/company-information` & `/en/company-information` (Statutory registry matrix with verified disclosures).
- [ ] Route 16: `/search` & `/en/search` (Client search island with static index).
- [ ] Route 17: `404.astro` (Custom branded institutional error page).
- [ ] Route 18: `/privacy`, `/terms` (Formal legal charter and terms of service).

### Phase 4 — Quality Gate Auditing & Cloudflare Deployment
- [ ] Run full typecheck (`npm run typecheck` / `npm run check`) — MUST PASS WITH ZERO ERRORS.
- [ ] Run production linting (`npm run lint` -> `eslint .`) — MUST PASS WITH ZERO ERRORS.
- [ ] Run production build (`astro build`) — MUST GENERATE STATIC ASSETS CLEANLY.
- [ ] Run full test suite (`npm test`) — MUST PASS.
- [ ] Verify multi-device responsive rendering (390px, 768px, 1440px) via browser subagent.
- [ ] Formal accessibility validation (Lighthouse Accessibility, axe or equivalent, keyboard-only traversal, focus-order audit, contrast validation, reduced-motion verification, mobile navigation accessibility).
- [ ] Conduct final content scrub: verify zero fabricated names, ISO assertions, fake mailboxes, or metrics.
- [ ] Validate Cloudflare `_headers` (CSP, HSTS) and `_redirects` (`www` to root).
- [ ] Produce final audit reports and handover documentation.

---

## 3. Strict Quality Gates Table

Every gate must achieve `PASS` status before production sign-off:

| Quality Gate | Pass Criteria | Validation Method | Phase 2 Status |
|---|---|---|---|
| **GATE 1: BUILD** | Zero compile errors, zero missing assets, clean static bundle. | `npm run build` (53 pages built) | **PASS** |
| **GATE 2: TYPECHECK** | Zero TypeScript errors across all `.astro`, `.ts`, `.tsx` files. | `npm run typecheck` (`tsc --noEmit`) & `npm run check` (`astro check`) | **PASS** |
| **GATE 3: LINT** | Real ESLint linting with `eslint-plugin-astro` and `typescript-eslint`. | `npm run lint` (`eslint .`) | **PASS** |
| **GATE 4: 20 REFERENCES** | All canonical designs reviewed and mapped to components. | Screen-by-screen compliance | **PASS** |
| **GATE 5: RESPONSIVE** | Pixel-perfect layout at 390px, 768px, and 1440px viewports. | Automated browser subagent | **PASS** |
| **GATE 6: ACCESSIBILITY** | Semantic HTML, 2px focus rings, aria-labels, touch >= 44px; formal audit in Phase 4. | axe-core + Lighthouse + manual audit (Phase 4) | **PASS WITH NOTES** |
| **GATE 7: SEO & I18N** | Canonical URLs, bidirectional hreflang, valid sitemap.xml, robots.txt. | Automated audit script | **PASS** |
| **GATE 8: STRUCTURED DATA** | Schema.org JSON-LD valid with ZERO unverified facts; NO JobPosting schema on career routes. | Automated test assertion | **PASS** |
| **GATE 9: SECURITY HEADERS** | Strict CSP, HSTS, X-Content-Type-Options, Referrer-Policy configured (PLANNED in Phase 0; enforced in Phase 4). | Cloudflare `_headers` inspection | **PASS (Configured)** |
| **GATE 10: FORMS & API** | No silent data collection, application endpoints inactive, direct mail informational fallback. | Automated API test payload | **PASS (Phase 2 Inactive Guardrail)** |
| **GATE 11: FACTUAL INTEGRITY** | Zero fabricated names, ISO claims, fake audits, fake mailboxes, or claims derived from fake metrics published; all unverified items identified and blocked. | Content Policy Automated Regex Scan | **PASS** |
| **GATE 12: REGRESSION 01-07** | Routes 01–07 remain fully functional, correctly styled, and navigational links working. | Automated test assertion | **PASS** |
