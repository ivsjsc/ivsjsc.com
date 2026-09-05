# IVS JSC Production Asset Plan

## Current state

Production currently has a working corporate brand foundation:

- `/public/logos/ivs-jsc.svg` — full corporate lockup.
- `/public/logos/ivs-mark.svg` — compact mark for mobile/dark surfaces.
- `/public/favicon.svg` — favicon derived from the corporate mark.

Before this optimization, production had no real `public/logos/`, `public/images/`, `public/icons/`, or `public/social/` asset system; the header/footer used text placeholders and structured data referenced a missing logo path.

## Asset directory contract

```text
public/
├── logos/
│   ├── ivs-jsc.svg
│   ├── ivs-mark.svg
│   ├── ivs-academy.svg        # pending optimized verified source
│   └── ivs-tech.svg           # pending optimized verified source
├── ecosystem/
│   ├── centercare.*
│   ├── learningcare.*
│   ├── teachermatch.*
│   ├── ivs-learn.*
│   ├── aivy.*
│   └── qrverified.*
├── media/
│   ├── home/
│   ├── about/
│   ├── impact/
│   ├── news/
│   └── careers/
├── social/
│   └── og-default.png
└── icons/
    └── ui/
```

Do not hotlink production assets from `ivsacademy.edu.vn`, `ivstech.store`, GitHub raw URLs, or another IVS repository. Import a verified source, optimize it, and serve it locally.

## Placement inventory

| Area | Asset | Priority | Recommended production spec |
|---|---|---:|---|
| Desktop header | IVS JSC full lockup | P0 | SVG, rendered height 32–36px |
| Mobile/tablet header | IVS compact mark + text | P0 | SVG mark, 32px visual width |
| Mobile drawer | IVS compact mark | P0 | SVG, 28–32px |
| Footer | IVS compact mark + HTML text | P0 | SVG; avoid dark text full lockup on navy |
| Favicon | IVS mark | P0 | SVG + optional 32×32 PNG fallback |
| Schema.org Organization | IVS JSC logo | P0 | Absolute URL to `/logos/ivs-jsc.svg` |
| IVS Academy cards/detail | Verified IVS Academy logo | P1 | Optimized SVG preferred, 40–56px |
| IVS Tech cards/detail | Verified IVS Tech logo | P1 | Optimized SVG preferred, 40–56px |
| Homepage hero | Corporate brand visual/banner | P1 | Desktop 1600×900 AVIF/WebP <= 300KB; mobile art direction approx. 768×900 |
| Homepage capabilities | Line icons | P1 | SVG, 24px, single visual language |
| Ecosystem cards | Product/platform marks | P1 | SVG/WebP, 40–48px |
| Ecosystem detail | Product hero/diagram | P2 | 1200×675 WebP/AVIF where useful |
| Impact cards | Case-study thumbnail | P1 | 1200×675 WebP/AVIF |
| Impact detail | Case-study hero | P1 | 1600×900 WebP/AVIF |
| News cards | Article thumbnail | P1 | 1200×675 WebP/AVIF |
| News article | Hero media | P1 | 1600×900 WebP/AVIF |
| Careers | Real workplace/team or abstract branded visual | P2 | 1600×800 WebP/AVIF |
| Contact | Routing icons only | P2 | SVG; do not publish a map before address verification |
| Company/legal | No decorative hero required | P3 | Keep editorial/minimal |
| 404 | Small branded illustration/mark | P2 | SVG/WebP |
| Social sharing | Default OG card | P0/P1 | 1200×630 PNG/JPEG, ideally < 300KB |
| Apple touch icon | IVS mark | P1 | 180×180 PNG |

## Verified upstream asset sources to review

- IVS Academy repository contains `images/logo/logo.svg` and existing banner/thumbnail assets.
- IVS Tech repository contains `public/logo.svg`, `public/ivs-tech.png`, `public/logo-centercare.png`, `public/aivy-logo.png`, `public/qrverified.png`, and banner assets.

These upstream files are source candidates only. Several are 400KB–1.6MB and should not be copied into production unchanged. Optimize SVG paths and convert large PNG/JPG assets to WebP/AVIF before use.

## Visual rules

1. Corporate IVS JSC identity always has visual priority.
2. Academy teal and Tech blue remain subordinate accents.
3. Do not place a full horizontal logo inside every card; use a compact mark where repeated.
4. Do not use fake employee/office photography.
5. Prefer real owned imagery; otherwise use branded abstract/system illustrations.
6. Every meaningful image needs descriptive alt text. Decorative images use empty alt text.
7. Always set intrinsic `width` and `height` to prevent CLS.
8. Lazy-load below-the-fold images; do not lazy-load the LCP hero image.
9. Do not add a hero banner purely to fill space. The current architectural hero may remain image-free until an approved visual exists.

## Social SEO

`SEO.astro` supports an optional page image. Until `public/social/og-default.png` exists, pages without verified social artwork intentionally use a normal summary card rather than pointing to a broken or placeholder image.

When the default OG asset is approved, use:

```text
/social/og-default.png
1200 × 630
```

and provide route-specific images for high-value case studies and news articles.
