# Current State & Repository Discovery

> **Document Status:** Complete (Phase 0 Discovery)  
> **Project:** IVS JSC Official Corporate Website  
> **Target Production Domain:** `https://ivsjsc.com`  
> **Date:** September 2026  
> **Architect / Lead Developer:** Lead Solutions Architect & Front-End Systems Lead  

---

## 1. Executive Summary

A comprehensive repository and environment audit was conducted for the official IVS JSC corporate web portal. The workspace currently contains only the normalized design handoff package under `./design-handoff/`. No production code, build scaffolding, package configuration, or repository version control has been initialized.

This greenfield state offers the ideal clean slate to establish a modern, standards-compliant, high-performance static-first corporate architecture with zero technical debt.

---

## 2. Environment & System Audit

| Component | Status / Version | Notes |
|---|---|---|
| **Operating System** | Windows (x64) | Shell: PowerShell 7.6.5 |
| **Node.js Runtime** | `v24.14.0` (LTS/Current) | Full ES modules and modern Web API support |
| **Package Manager** | `npm v11.9.0` | Ready for npm workspace or standard dependency lockfile |
| **Version Control** | `git version 2.49.0.windows.1` | Workspace is **not yet a git repository** (`.git` missing) |
| **Workspace Root** | `d:\IVS\Website\ivsjsc.com` | Empty except for `./design-handoff/` |
| **Production Project** | Not initialized | Greenfield implementation |
| **Cloudflare Config** | Not initialized | `wrangler.toml`, `_headers`, and `_redirects` to be created |
| **Environment Variables** | None present | No `.env` file; strict separation of build-time config |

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

## 5. Next Steps for Phase 1 Scaffolding

Once Phase 0 discovery and architecture documentation is accepted:
1. Initialize local Git repository with `.gitignore`.
2. Scaffold Astro project with TypeScript in strict mode.
3. Integrate Tailwind CSS configured with the canonical tokens from `DESIGN.md`.
4. Enforce static-first architecture: Astro/semantic HTML first; lightweight Vanilla JS for trivial UI interactions (mobile navigation drawer toggle, disclosure accordions); React integration strictly reserved for complex stateful islands (fuzzy search modal, multi-attribute directory filters, form state machines).
5. Configure Cloudflare Pages static build output.
