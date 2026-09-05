# Architecture Specification — IVS JSC Corporate Portal

> **Document Status:** Complete (Phase 0 Architecture)  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Architecture Paradigm:** Static-First, Island Hydration, Edge-Distributed  
> **Lead Architect:** Lead Solutions Architect & Front-End Systems Lead  

---

## 1. Architectural Philosophy & Objectives

The primary objective of `ivsjsc.com` is to serve as the high-credibility corporate anchor and institutional hub for IVS JSC. It must communicate corporate competence, structural clarity, and technical excellence without resorting to typical startup hype, bloated client runtimes, or unvalidated claims.

### Core Architectural Tenets

1. **Static-First & Strict JavaScript Hierarchy:**  
   Preserve the static-first architecture. Every public route is pre-rendered to optimized static HTML and CSS at build time. Client interactivity follows a strict 3-tier order:
   - **Tier 1:** Astro / semantic HTML first
   - **Tier 2:** Vanilla JS for trivial interactions (drawer toggles, accordions, dialogs)
   - **Tier 3:** React island only when state complexity justifies hydration  
   *Rule: Do not hydrate React unnecessarily for simple navigation or UI controls.*

2. **SEO & Internationalization First:**  
   Bilingual parity (Vietnamese default at `/`, English at `/en/`) with native canonical URLs, bidirectional `hreflang` headers, semantic HTML5, and automated XML sitemaps.

3. **Accessibility & Device Parity (WCAG 2.2 AA):**  
   Mobile-first engineering adhering strictly to `DESIGN.md` breakpoints (390px, 768px, 1440px), 48px mobile touch targets, keyboard navigation traps for modals/drawers, and visible 2px focus indicators.

4. **Zero-Maintenance Edge Scalability:**  
   Deployed to Cloudflare Pages' global anycast edge network, delivering sub-50ms TTFB worldwide with 100% cache hit ratios and near-zero operational expenditure.

5. **Strict Factual Integrity:**  
   No unverified corporate registrations, addresses, leadership, revenue, or certifications are exposed in markup, metadata, or JSON-LD structured schemas. Do not derive qualitative claims from fabricated metrics.

6. **No Premature Complexity & Zero Unvalidated Persistence:**  
   No databases (MongoDB, PostgreSQL), no Firebase dependencies, no full-stack server containers, and no unvalidated persistence layers (KV, D1, R2, SQL, queue storage). No persistence layer will be introduced without a validated requirement.

---

## 2. Technology Stack Selection

```text
┌─────────────────────────────────────────────────────────────┐
│                 Cloudflare Pages Edge Host                  │
│       Cloudflare Pages + Anycast CDN + Edge Functions       │
│                  (PLANNED for Phase 3/4)                    │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                    Astro 5.x SSG Engine                     │
│  - Pre-rendered static HTML routes                          │
│  - Astro Content Collections + Zod Schema Validation        │
│  - TypeScript 5.x (Strict Type Checking)                    │
│  - Tailwind CSS 3.4+ / Design Tokens System                 │
└──────────────────────────────┬──────────────────────────────┘
                               │
       ┌───────────────────────┼───────────────────────┐
       │                       │                       │
┌──────▼────────────────┐ ┌────▼────────────────┐ ┌────▼────────────────┐
│  Static Astro Pages   │ │ Lightweight Vanilla │ │   Complex React     │
│  & Semantic HTML      │ │ Interaction Scripts │ │      Islands        │
│  (Priority 1)         │ │ (Priority 2)        │ │ (Priority 3)        │
│  - Zero JS overhead   │ │ - Mobile nav toggle │ │ - State justified   │
│  - Instant first paint│ │ - Accordion panels  │ │ - SearchModal       │
│  - Full SEO indexable │ │ - Modal focus traps │ │ - Directory filters │
│                       │ │ - No framework load │ │ - Form state machine│
└───────────────────────┘ └─────────────────────┘ └─────────────────────┘
```

| Layer | Technology | Architectural Rationale & Status |
|---|---|---|
| **SSG Framework** | **Astro 5.x** | Industry-standard static site generator with partial hydration (Islands Architecture), built-in internationalization routing, and content collections. |
| **Language** | **TypeScript 5.x** | Enforces strict compile-time types for content schemas, component props, and API contracts. |
| **Styling** | **Tailwind CSS + Custom CSS** | Zero-runtime atomic CSS mapped strictly to the canonical tokens in `DESIGN.md` (colors, 4pt spacing scale, typography, elevations). |
| **Trivial Interactivity** | **Vanilla JS / Semantic HTML** | Mobile navigation drawer, accordion disclosure, and focus management designed without framework runtime. |
| **Complex Islands** | **React 18+ (Opt-in only)** | Strictly limited to components where state complexity justifies hydration (interactive fuzzy search, multi-facet directory filtering, form state machines). |
| **Edge Hosting** | **Cloudflare Pages** | **PLANNED (Phase 4):** Global static asset serving, automated Git CI/CD deployments, atomic rollbacks, zero server management. |
| **Dynamic Form API** | **Cloudflare Pages Functions** | **PLANNED (Phase 3):** Serverless edge functions (`/api/contact`, `/api/careers`) for input sanitization, Turnstile bot verification, and rate limiting. |
| **Icons & Typography** | **Google Fonts + Material Symbols Outlined** | Clean, highly legible typography with robust Vietnamese diacritics support. Icons loaded via lightweight inline SVG symbols. |

---

## 3. Brand Architecture & Domain Topology

```text
                     IVS JSC (Master Brand)
                       https://ivsjsc.com
                               │
               ┌───────────────┴───────────────┐
               │                               │
          IVS Academy                       IVS Tech
   (Education Business Unit)        (Technology Business Unit)
   https://ivsacademy.edu.vn/          https://ivstech.store/
```

### Strategic Boundaries

- **`ivsjsc.com` (Corporate Master Portal):**  
  Answers corporate inquiries, articulates overall vision, governance, ecosystem platforms, impact case studies, press announcements, career opportunities, and direct routing. It is **not** an LMS, and **not** an e-commerce catalog.
- **`ivsacademy.edu.vn` (Education Operational Portal):**  
  Direct enrollment, teacher training programs, academic curricula, institutional accreditation. External links from `ivsjsc.com` direct here.
- **`ivstech.store` (Technology & Commercial Platform):**  
  Enterprise hardware/software licensing, cloud product sales, commercial store. External links from `ivsjsc.com` direct here.
- **Equal Peer Hierarchy:**  
  The site hierarchy must always present IVS Academy and IVS Tech as equal foundational pillars under IVS JSC holding governance. Neither is subordinate to the other.

---

## 4. Internationalization & Routing Architecture

### Route Parity (VI / EN)

Vietnamese (`vi`) is the default locale located at root `/`, and English (`en`) is located under prefix `/en/`.

```text
Vietnamese (Default)           English (Alternate)            Template / Page Type
/                             /en/                           Homepage
/about                        /en/about                      About IVS JSC
/businesses                   /en/businesses                 Operating Businesses
/businesses/ivs-academy       /en/businesses/ivs-academy     IVS Academy Detail
/businesses/ivs-tech          /en/businesses/ivs-tech        IVS Tech Detail
/ecosystem                    /en/ecosystem                  Ecosystem Directory
/ecosystem/[slug]             /en/ecosystem/[slug]           Ecosystem Entity Detail
/impact                       /en/impact                     Impact & Case Studies
/impact/[slug]                /en/impact/[slug]              Case Study Detail
/news                         /en/news                       Corporate Newsroom
/news/[slug]                  /en/news/[slug]                News Article Detail
/careers                      /en/careers                    Careers Portal
/careers/[slug]               /en/careers/[slug]             Job Position Detail
/contact                      /en/contact                    Corporate Contact & Inquiries
/company-information          /en/company-information        Statutory & Legal Information
/search                       /en/search                     Directory & Portal Search
/privacy                      /en/privacy                    Privacy Policy
/terms                        /en/terms                      Terms of Service
/notices                      /en/notices                    Corporate Notices & Compliance
/404                          /en/404                        Custom Branded 404 Error Page
```

### Astro i18n Configuration Strategy

```typescript
// astro.config.mjs
export default defineConfig({
  site: 'https://ivsjsc.com',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: {
      prefixDefaultLocale: false // '/' for VI, '/en/' for EN
    }
  },
  output: 'static',
  adapter: cloudflare()
});
```

Every page automatically generates `<link rel="alternate" hreflang="vi" href="..." />`, `<link rel="alternate" hreflang="en" href="..." />`, and `<link rel="alternate" hreflang="x-default" href="..." />`.

---

## 5. Content Architecture & Schema Enforcement

To prevent arbitrary content authoring and ensure complete separation of data from templates, Astro's `getCollection()` and Zod schemas govern all structured content:

```text
src/content/
├── config.ts              (Zod schemas for all collections)
├── businesses/            (ivs-academy.json, ivs-tech.json)
├── ecosystem/             (centercare.md, learningcare.md, teachermatch.md, ...)
├── caseStudies/           (high-concurrency-assessment.md, ...)
├── news/                  (2025-06-infrastructure-framework.md, ...)
├── careers/               (senior-systems-architect.md, ...)
├── milestones/            (corporate historical timeline data)
├── leadership/            (corporate leadership records / verification placeholders)
└── companyInfo/           (statutory registry, tax ID, addresses)
```

Content collections are strictly typed. Any missing required fields or type mismatches fail the build during `astro check`.

---

## 6. JavaScript & Island Hydration Strategy

To enforce the static-first architecture, interactivity is governed by a strict hierarchy:

1. **Astro / Semantic HTML First:**  
   95%+ of components (Hero, Cards, Headers, Footers, Case Study grids, Markdown renderers) render zero client JavaScript.
2. **Vanilla JS for Trivial Interactions:**  
   Simple navigation and UI controls—including the mobile navigation drawer toggle, disclosure accordions, and dialog open/close controls—must use semantic HTML (`<dialog>`, `<details>`, ARIA attributes) with lightweight Vanilla JS scripts. **Do not hydrate React unnecessarily for simple navigation or UI controls.**
3. **React Island Only When State Complexity Justifies Hydration:**  
   React 18 components are strictly restricted to islands requiring complex client-side state coordination:
   - **`SearchModal` (`client:idle`):** Manages real-time fuzzy search queries, token highlighting, and keyboard navigation across the pre-indexed static search collection.
   - **`EcosystemFilter` (`client:visible`):** Manages multi-faceted filtering across the 6 approved entity types and relationship states with real-time URL query parameter synchronization.
   - **`ContactForm` & `JobApplicationForm` (`client:visible`):** Manages complex form state machines (idle, validating, submitting, error, success), client-side Zod validation, and Cloudflare Turnstile challenge lifecycles.

---

## 7. Form Processing & Delivery Architecture (PLANNED — Phase 3)

> [!IMPORTANT]
> **Form Delivery & Persistence Governance:**  
> All security controls, Pages Functions, and mailer integrations described below are **PLANNED** for Phase 3. The architecture adheres to the strict conditional rule:
> ```text
> IF verified production destination is configured:
>     form submission enabled (Forward via encrypted SMTP/API)
> ELSE:
>     form submission remains disabled/config-required
> ```
> - **No user inquiry may be accepted unless its delivery/persistence path is defined.**
> - **Zero unvalidated persistence:** Do not introduce KV, D1, R2, Firebase, SQL, queue storage, or any other persistence layer without a validated requirement.
> - **Corporate Contact:** Do not treat `contact@ivsjsc.com` as a verified corporate email. The destination address must be configuration-driven (`CORPORATE_DESTINATION_EMAIL`). Do not publish any `@ivsjsc.com` mailbox unless explicitly verified as existing; use `[VERIFIED CORPORATE CONTACT REQUIRED]` as the public fallback token.

```text
[Browser Form (React Island)]
      │
      ▼  (POST JSON payload + Turnstile Token)
[Cloudflare Pages Function: /api/contact (PLANNED)]
      │
      ├── 1. Method & Origin Guard: Reject non-POST or cross-origin requests
      ├── 2. Edge Rate Limiter (PLANNED): IP-based sliding window
      ├── 3. Honeypot check: Hidden spam trap must be empty
      ├── 4. Cloudflare Turnstile token validation via secret key (PLANNED)
      ├── 5. Input schema sanitization via Zod validator
      └── 6. Delivery Decision:
             ├── IF verified production destination is configured:
             │   Forward payload via encrypted SMTP / transactional API
             └── ELSE:
                 Halt submission; return 503 / config-required state
                 (No inquiry accepted without validated delivery path)
```

- **Zero Exposed Secrets:** All credentials (`TURNSTILE_SECRET_KEY`, `MAILER_API_KEY`) reside exclusively in Cloudflare Pages encrypted environment variables.

---

## 8. Quality Assurance & Performance Budget

| Metric | Target | Enforcement Tool |
|---|---|---|
| **Lighthouse Performance** | `>= 95` | Automated CI Lighthouse run |
| **Lighthouse Accessibility** | `>= 98` (WCAG 2.2 AA) | axe-core + Lighthouse |
| **Lighthouse Best Practices** | `>= 98` | Lighthouse CI |
| **Lighthouse SEO** | `100` | Automated metadata check |
| **Largest Contentful Paint (LCP)** | `< 1.8s` | Core Web Vitals audit |
| **Cumulative Layout Shift (CLS)** | `< 0.02` | Zero unreserved image dimensions |
| **Interaction to Next Paint (INP)**| `< 100ms` | Zero main-thread blocking scripts |
| **Total JavaScript Bundle** | `< 45KB` (compressed) | Astro static build analyzer |
