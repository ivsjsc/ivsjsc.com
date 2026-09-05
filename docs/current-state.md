# Current State & Repository Discovery

> **Document Status:** Complete (Phase 1 — Production Foundation Implemented)  
> **Project:** IVS JSC Official Corporate Website  
> **Target Production Domain:** `https://ivsjsc.com`  
> **Date:** September 2026  
> **Architect / Lead Developer:** Lead Solutions Architect & Front-End Systems Lead  

---

## 1. Executive Summary

A comprehensive repository and environment audit was conducted for the official IVS JSC corporate web portal, followed by the complete implementation of **PHASE 1 — PRODUCTION FOUNDATION** and subsequent QA correction pass. Git has been initialized with a clean Phase 0 baseline commit. The production project is scaffolded using Astro 5.18.2, TypeScript 5.7.3 in strict mode, ESLint with `eslint-plugin-astro` and `typescript-eslint`, and Tailwind CSS configured directly against canonical design tokens from `./design-handoff/docs/DESIGN.md`.

All Phase 1 canonical routes (01 Homepage, 02 About, 03 Businesses, 04 IVS Academy, 05 IVS Tech, 06 Ecosystem, and 07 Ecosystem Detail for 6 configured ecosystem entities) along with bilingual `/en/` parity have been IMPLEMENTED & ACCEPTED. Supporting routes outside canonical 01–07 are SCAFFOLDED ONLY (NOT PHASE-ACCEPTED, NOT COUNTED AS COMPLETE). Quality gates have been validated with zero compile errors, zero type errors, zero ESLint warnings, and zero fabricated corporate claims.

---

## 2. Environment & System Audit

| Component | Status / Version | Notes |
|---|---|---|
| **Operating System** | Windows (x64) | Shell: PowerShell 7.6.5 |
| **Node.js Runtime** | `v24.14.0` (LTS/Current) | Full ES modules and modern Web API support |
| **Package Manager** | `npm v11.9.0` | `package.json` and `package-lock.json` configured |
| **Version Control** | `git version 2.49.0.windows.1` | Git initialized; Phase 0 baseline committed; working tree clean |
| **Workspace Root** | `d:\IVS\Website\ivsjsc.com` | Production source under `src/`, read-only `design-handoff/` preserved |
| **Framework & Engine** | Astro 5.18.2 | Static pre-rendering (SSG), zero client JS overhead for static markup |
| **Styling & Tokens** | Tailwind CSS 3.4.17 + CSS Vars | Canonical tokens directly mapped from `DESIGN.md` |
| **Type Checking** | TypeScript 5.7.3 (`strict: true`) | `npm run typecheck` (`tsc --noEmit`) & `npm run check` (`astro check`) passing (0 errors, 0 warnings, 0 hints) |
| **Linting** | ESLint 10.10.0 (`eslint-plugin-astro`, `typescript-eslint`) | `npm run lint` (`eslint .`) passing with 0 errors |
| **Bilingual Support** | Astro i18n (`vi` default, `en` subpath) | Bidirectional hreflang, reciprocal alternate routing |

---

## 3. Repository Directory Structure

```text
d:\IVS\Website\ivsjsc.com\
│
├── design-handoff/                    [READ-ONLY DESIGN SPECIFICATION]
│   ├── README.md                      Package overview
│   ├── manifest.json                  Canonical 20-screen manifest with SHA256 checksums
│   ├── docs/
│   │   ├── DESIGN.md                  Canonical design authority (tokens, layout, rules)
│   │   ├── SCREEN_INVENTORY.md        Inventory of 20 canonical designs
│   │   ├── ROUTE_MAP.md               Mapping of design screens to production URLs
│   │   └── ANTIGRAVITY_MASTER_PROMPT.md Lead Developer execution master contract
│   ├── content/
│   │   └── CONTENT_POLICY.md          Factual integrity and content authority rules
│   ├── screens/                       Canonical 20 screens (screen.png + code.html)
│   │   ├── 01_homepage/
│   │   ├── 02_about/
│   │   ├── 03_businesses/
│   │   ├── 04_business_ivs_academy/
│   │   ├── 05_business_ivs_tech/
│   │   ├── 06_ecosystem/
│   │   ├── 07_ecosystem_detail/
│   │   ├── 08_impact/
│   │   ├── 09_case_study_detail/
│   │   ├── 10_newsroom/
│   │   ├── 11_news_article/
│   │   ├── 12_careers/
│   │   ├── 13_job_detail/
│   │   ├── 14_contact/
│   │   ├── 15_corporate_information/
│   │   ├── 16_search/
│   │   ├── 17_404/
│   │   ├── 18_legal/
│   │   ├── 19_mobile_navigation/
│   │   └── 20_component_library/
│   ├── assets/
│   │   └── README.md                  Guidance on source asset promotion
│   └── archive/                       [NON-CANONICAL — IGNORE FOR PRODUCTION]
│       ├── obsolete/
│       ├── reference-fragments/
│       └── stitch-generated-design-docs/
│
└── docs/                              [ARCHITECTURE & DISCOVERY DELIVERABLES]
    ├── current-state.md               (This file)
    ├── architecture.md                Technical architecture & tech stack specification
    ├── content-model.md               Data schema, entities & content sanitization audit
    ├── implementation-plan.md         Phased implementation plan & quality gates
    ├── design-system-implementation.md Design tokens & component inventory
    ├── seo.md                         SEO, metadata, hreflang & structured data
    ├── security.md                    Static security headers & form submission guardrails
    └── deployment.md                  Cloudflare Pages build & deployment config
```

---

## 4. Authoritative Sources Review Summary

1. **`./design-handoff/docs/DESIGN.md`**:  
   - Established single source of truth for visual tokens, grid, typography, colors, and layout rules.
   - Master Brand: IVS JSC is master corporate brand; IVS Academy and IVS Tech are **equal-level** business units.
   - Target aesthetics: Clean, institutional, corporate editorial; no generic SaaS templates, no neon/cyberpunk, no fake dashboards.
   - Accessibility: WCAG 2.2 AA target, minimum 44px (mobile 48px) touch targets, 2px focus ring (`#2563EB`).
   - Breakpoints: Mobile 320–767px (primary 390px), Tablet 768–1199px (primary 768px), Desktop >= 1200px (primary 1440px).

2. **`./design-handoff/docs/SCREEN_INVENTORY.md`**:  
   - Confirms exactly 20 canonical Stitch screen references (`01_homepage` through `20_component_library`).
   - Every canonical screen has verified `screen.png` and `code.html`.

3. **`./design-handoff/docs/ROUTE_MAP.md`**:  
   - Establishes canonical production routes for all screens, with mandatory bilingual `/en/` parity.

4. **`./design-handoff/content/CONTENT_POLICY.md`**:  
   - Establishes strict 4-tier content authority order:
     1. User-supplied verified corporate documents.
     2. Explicitly verified files in `content/`.
     3. Official public service descriptions on `ivsacademy.edu.vn` and `ivstech.store`.
     4. Stitch HTML (visual reference only; non-authoritative for facts).
   - Strict ban on fabricated facts (founding dates, addresses, ISO certifications, partner counts, revenue, student/client statistics).

5. **`./design-handoff/docs/ANTIGRAVITY_MASTER_PROMPT.md`**:  
   - Mandatory execution guidelines for the Lead Developer.
   - Establishes quality gates (Build, Typecheck, Lint, 20 References Reviewed, Public Routes, 390px/768px/1440px Responsive, Accessibility, Structured Data, Security Headers, Form handling).

6. **All 20 Canonical Screens under `./design-handoff/screens/`**:  
   - All 20 screens inspected and reviewed.
   - Detailed structural and component mappings completed.
   - Factual content scrub completed with comprehensive risk registry.

---

---

## 5. Route Scope & Implementation Accounting

Production routes are classified using strict quality accounting:

| Route URI (`vi` / `en`) | Canonical Design | Classification | Phase Status | Notes |
|---|---|---|---|---|
| `/`, `/en/` | `01_homepage` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | 8 canonical sections, responsive drawer, i18n |
| `/about`, `/en/about` | `02_about` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | Dual-axis model, leadership narrative |
| `/businesses`, `/en/businesses` | `03_businesses` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | Equal-weight showcase of Academy and Tech |
| `/businesses/ivs-academy`, `/en/businesses/ivs-academy` | `04_business_ivs_academy` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | Corporate summary & verified portal link |
| `/businesses/ivs-tech`, `/en/businesses/ivs-tech` | `05_business_ivs_tech` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | Corporate summary & verified store link |
| `/ecosystem`, `/en/ecosystem` | `06_ecosystem` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | 6 entity classifications, client filtering |
| `/ecosystem/[slug]`, `/en/ecosystem/[slug]` | `07_ecosystem_detail` | **IMPLEMENTED & ACCEPTED** | Phase 1 Complete | 6 configured ecosystem entities detail views |
| `/impact`, `/en/impact` | `08_impact` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | Category filtering, qualitative outcomes, enterprise CTA |
| `/impact/[slug]`, `/en/impact/[slug]` | `09_case_study_detail` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | 3 configured case studies (structural models), static generation, BreadcrumbList |
| `/news`, `/en/news` | `10_newsroom` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | Featured story, category scroll, lightweight search, year archive |
| `/news/[slug]`, `/en/news/[slug]` | `11_news_article` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | 3 configured articles, corporate attribution, NewsArticle schema |
| `/careers`, `/en/careers` | `12_careers` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | Why IVS, areas of work, compliant empty state, Expression of Interest |
| `/careers/[slug]`, `/en/careers/[slug]` | `13_job_detail` | **IMPLEMENTED & ACCEPTED** | Phase 2 Complete | Safety-gated route (0 public vacancies active, sample profiles strictly quarantined) |
| `/contact`, `/en/contact` | `14_contact` | **SCAFFOLDED ONLY** | NOT PHASE-ACCEPTED | Form inactive pending Phase 3 verification |
| `/company-information`, `/en/company-information` | `15_corporate_information` | **SCAFFOLDED ONLY** | NOT PHASE-ACCEPTED | Corporate disclosures template pending Phase 3 statutory verification |
| `/search`, `/en/search` | `16_search` | **SCAFFOLDED ONLY** | NOT PHASE-ACCEPTED | Stub pending Phase 3 client search island |
| `/privacy`, `/en/privacy`, `/terms`, `/en/terms` | `18_legal` | **SCAFFOLDED ONLY** | NOT PHASE-ACCEPTED | Policy shells pending Phase 3 legal review |
| `/404` | `17_404` | **SCAFFOLDED ONLY** | NOT PHASE-ACCEPTED | Custom error template pending Phase 3 acceptance |

---

## 6. Next Steps: Phase 3 Scope

Phase 2 Content Collections and Expanded Static Routes (08–13) are complete and fully accepted.
The project is ready for Phase 3:
1. Implementation of 14_contact (verified contact channels, form handling / validation).
2. Implementation of 15_corporate_information (statutory corporate disclosures).
3. Implementation of 16_search (client search island with lightweight index).
4. Implementation of 17_404 (custom branded error page).
5. Implementation of 18_legal (Privacy Policy & Terms of Service).

