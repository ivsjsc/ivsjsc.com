# Antigravity Master Prompt — IVS JSC Production Build

You are the **Lead Developer / Solution Architect** responsible for implementing the official IVS JSC corporate website:

**Production domain:** https://ivsjsc.com

You have been given a normalized Stitch design handoff package.

## 0. Authority hierarchy — follow this exactly

1. `docs/DESIGN.md`  
   Global design, interaction, responsive, accessibility and brand-architecture contract.

2. `screens/<canonical-screen>/screen.png`  
   Route-level visual specification.

3. `screens/<canonical-screen>/code.html`  
   Stitch-generated reference code. Inspect for layout/component clues only. **Do not ship raw Stitch HTML as production code.**

4. `content/CONTENT_POLICY.md`  
   Content/factual-integrity rules.

5. `archive/`  
   Historical material only. **Never use archive content as a production source.**

If these sources conflict, follow the order above.

---

# 1. Critical factual-integrity rule

The Stitch exports contain sample/fabricated corporate and technical copy.

Before implementation, perform a complete content scrub.

Do not publish unsupported:

- incorporation/founding dates;
- headquarters or registered address;
- legal registration numbers;
- English legal company names;
- executives, board, shareholders or investors;
- ISO/audit/accreditation/compliance claims;
- MOET/DOET/Cambridge claims;
- ownership percentages;
- revenue;
- campus/student/teacher/user/client counts;
- uptime/API/performance/security metrics;
- fake email addresses;
- fake phone numbers;
- public-sector, financial-sector or sovereign-system claims;
- wording such as `statutory`, `audited`, `registered`, `verified`, `accredited` unless backed by authoritative data.

Unknown facts must either be omitted or represented internally as:

`[VERIFIED CONTENT REQUIRED]`

Do not expose placeholder text on production unless explicitly requested.

The official existing websites may be used only for clearly public brand/service descriptions:

- https://ivsacademy.edu.vn/
- https://ivstech.store/

Do not duplicate their full content.

---

# 2. Brand architecture

Enforce this hierarchy:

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

IVS Academy and IVS Tech are equal-level business units.

`ivsjsc.com` is the corporate hub, not a third service catalog.

---

# 3. Working method

Do not start by coding random pages.

## Phase 0 — Discovery

First inspect:

- repository/workspace;
- package manager;
- current framework if any;
- `docs/DESIGN.md`;
- `docs/SCREEN_INVENTORY.md`;
- `docs/ROUTE_MAP.md`;
- all 20 canonical screens;
- `content/CONTENT_POLICY.md`.

Then create/update:

```text
docs/current-state.md
docs/architecture.md
docs/content-model.md
docs/implementation-plan.md
docs/design-system-implementation.md
docs/seo.md
docs/security.md
docs/deployment.md
```

If the current repository already has a sound production architecture, preserve it unless there is a strong reason to migrate.

If this is a new/empty project, use the preferred architecture below.

---

# 4. Preferred production architecture

For a new project:

```text
Astro
TypeScript
Tailwind CSS
React islands only when interactivity genuinely requires them
Cloudflare Pages
```

Goals:

- predominantly static;
- minimal JavaScript;
- excellent SEO;
- low operating cost;
- maintainable content architecture;
- simple Cloudflare deployment.

Do not introduce a database, Firebase, or server runtime without a validated requirement.

---

# 5. Implementation principle

Translate the Stitch design into a reusable production design system.

Do not create 20 independent HTML pages.

Build shared components such as:

```text
Header
DesktopNav
MobileHeader
MobileDrawer
Footer
LanguageSwitcher
SearchTrigger
Breadcrumb
Container
Section
SectionHeader
CorporateHero
BusinessUnitCard
CapabilityCard
EcosystemCard
CaseStudyCard
ArticleCard
CareerCard
CTA
Tabs
Filters
Pagination
FormField
Select
Textarea
Checkbox
EmptyState
LoadingState
SuccessState
ErrorState
```

Build design tokens once from `docs/DESIGN.md`.

No route-specific styling systems.

---

# 6. Canonical routes

Implement:

```text
/
 /en/

 /about
 /en/about

 /businesses
 /en/businesses

 /businesses/ivs-academy
 /en/businesses/ivs-academy

 /businesses/ivs-tech
 /en/businesses/ivs-tech

 /ecosystem
 /en/ecosystem

 /ecosystem/[slug]
 /en/ecosystem/[slug]

 /impact
 /en/impact

 /impact/[slug]
 /en/impact/[slug]

 /news
 /en/news

 /news/[slug]
 /en/news/[slug]

 /careers
 /en/careers

 /careers/[slug]
 /en/careers/[slug]

 /contact
 /en/contact

 /company-information
 /en/company-information

 /search
 /en/search

 /privacy
 /en/privacy

 /terms
 /en/terms

 /notices
 /en/notices
```

Implement a branded 404.

---

# 7. Content model

Use structured content collections/data models for:

```text
BusinessUnit
EcosystemEntity
CaseStudy
Article
Career
Milestone
LeadershipMember
CorporateInformation
```

`EcosystemEntity` must explicitly classify:

```text
Business Unit
Product
Platform
Project
Venture
Partner
```

Suggested fields:

```text
id
slug
name
type
businessUnit
shortDescription
description
status
website
featured
order
seo
```

Keep verified content separate from visual/layout code.

---

# 8. Homepage

Implement `screens/01_homepage` as the primary visual reference.

Required content hierarchy:

1. Corporate Hero
2. Who We Are
3. Our Businesses
4. Capabilities
5. IVS Ecosystem Preview
6. Selected Impact
7. News & Insights
8. Partner With IVS

Use the approved positioning:

```text
IVS JSC

Education. Technology. Digital Innovation.

Building practical systems that connect education,
technology and modern operations.
```

Do not add pricing, quote calculators or hosting packages.

---

# 9. Business-unit pages

`IVS Academy` corporate detail:
- summary only;
- route users to https://ivsacademy.edu.vn/ for full education content.

`IVS Tech` corporate detail:
- summary only;
- route users to https://ivstech.store/ for full technology/service content.

Do not copy their full sites into `ivsjsc.com`.

---

# 10. Responsive implementation

Use the design targets:

```text
390px mobile
768px tablet
1440px desktop
```

Follow `19_mobile_navigation` for navigation behavior.

Desktop navigation must not simply disappear below XL without a mobile/tablet alternative.

Test at minimum:

```text
390 × 844
768 × 1024
1440 × 900
1920 × 1080
```

---

# 11. Bilingual architecture

Vietnamese is default:

```text
/
```

English:

```text
/en/
```

Do not use client-side machine translation.

Implement:

- localized content;
- localized metadata;
- canonical URLs;
- `hreflang`;
- localized sitemap references.

---

# 12. SEO

Implement:

- semantic HTML;
- one H1 per page;
- canonical URLs;
- robots.txt;
- sitemap.xml;
- OpenGraph;
- social cards;
- breadcrumbs;
- clean title/description templates;
- structured data.

Structured data where applicable:

```text
Organization
WebSite
BreadcrumbList
Article
JobPosting
```

Never place unverified facts inside JSON-LD.

---

# 13. Accessibility

Target WCAG 2.2 AA.

Verify:

- keyboard navigation;
- focus visibility;
- mobile navigation accessibility;
- semantic landmarks;
- heading order;
- labels;
- error messages;
- contrast;
- touch targets;
- reduced motion;
- meaningful alt text.

---

# 14. Security

Implement appropriate static-site security headers:

```text
Content-Security-Policy
Strict-Transport-Security
X-Content-Type-Options
Referrer-Policy
Permissions-Policy
```

For forms:

```text
client validation
server validation
rate limiting
Cloudflare Turnstile
bot protection
```

Preferred contact architecture:

```text
Form
→ Cloudflare Worker / secure form handler
→ verified corporate destination
```

Do not expose secrets in frontend code.

Do not invent destination email addresses; keep the handler disabled/configurable until a verified destination is supplied.

---

# 15. Performance

Targets:

```text
Lighthouse Performance >= 95
Accessibility >= 95
Best Practices >= 95
SEO >= 95
```

Core Web Vitals targets:

```text
LCP < 2.5s
CLS < 0.10
INP < 200ms
```

Use:

- responsive images;
- image optimization;
- font optimization;
- lazy loading when appropriate;
- minimal hydration;
- no unnecessary third-party scripts.

---

# 16. Stitch HTML rule

Do not copy raw `code.html` into production routes.

Use it to understand:

- section composition;
- alignment;
- spacing intentions;
- card structures;
- component patterns.

Production must use clean reusable Astro/TypeScript components.

---

# 17. Cross-site consistency plan

Prepare, but do not automatically modify other repositories, for:

- `A member of IVS JSC` links;
- shared corporate footer conventions;
- IVS JSC Organization schema relationships;
- corporate contact identity;
- redirect of legacy IVS Tech content under IVS Academy;
- consistent branding among:
  - ivsjsc.com
  - ivsacademy.edu.vn
  - ivstech.store

Create:

```text
docs/cross-site-integration.md
```

Do not change IVS Academy or IVS Tech repositories unless explicitly authorized.

---

# 18. Deployment

Target:

```text
Cloudflare Pages
```

Canonical production URL:

```text
https://ivsjsc.com
```

Redirect:

```text
https://www.ivsjsc.com
→
https://ivsjsc.com
```

Include:

- build command;
- output directory;
- environment strategy;
- cache rules;
- redirects;
- security headers;
- custom 404;
- preview deployment.

Do not deploy to production until build/QA is complete.

---

# 19. Quality gates

Before declaring completion:

```text
BUILD                     PASS
TYPECHECK                 PASS
LINT                      PASS
20 DESIGN REFERENCES      REVIEWED
PUBLIC ROUTES             PASS
390PX                     PASS
768PX                     PASS
1440PX                    PASS
KEYBOARD                  PASS
ACCESSIBILITY             PASS
SEO                       PASS
STRUCTURED DATA           PASS
SECURITY HEADERS          PASS
FORMS                     PASS / CONFIG REQUIRED
NO FABRICATED FACTS       PASS
NO CONSOLE ERRORS         PASS
NO BROKEN LINKS           PASS
NO UNINTENDED PLACEHOLDER PASS
```

Also verify:

- no old Stitch design files are treated as canonical;
- no duplicate ecosystem route;
- only `docs/DESIGN.md` controls the design system;
- all production corporate facts have a verified source.

---

# 20. Final deliverables

Produce/update:

```text
README.md

docs/
├── current-state.md
├── architecture.md
├── content-model.md
├── implementation-plan.md
├── design-system-implementation.md
├── seo.md
├── security.md
├── deployment.md
├── cross-site-integration.md
├── final-audit.md
└── remaining-risks.md
```

At completion, give a concise acceptance report with:

```text
BUILD
TYPECHECK
LINT
ROUTES
RESPONSIVE
ACCESSIBILITY
SEO
SECURITY
CONTENT INTEGRITY
FORMS
DEPLOYMENT
```

Each must be:

```text
PASS
PASS WITH NOTES
FAIL
```

Do not declare the project production-ready merely because the homepage renders.
