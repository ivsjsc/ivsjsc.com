# IVS JSC Production Brand Asset Plan

## 1. Executive Summary & Brand Foundation

The corporate brand identity of **IVS JSC (Công ty Cổ phần IVS)** is anchored directly in authentic brand artwork established by the operating business units (IVS Academy and IVS Tech):

- **Master Monogram Mark**: The stylized, interconnected letterforms **I-V-S** (corporate navy `#004C8C` / `#024F93` / `#053D75`) with an embedded central **Lightbulb & Network Constellation Globe** (innovation orange `#F36F21` / `#E47105` / `#D44F11`) symbolizing the synthesis of education, technical rigor, and digital connectivity.
- **Outer Contrast Badge**: An integrated oval boundary (`#EEEEEE`) that preserves legibility and high contrast across both light backgrounds (header/white content) and dark navy surfaces (`#07111F` in footer and drawer).
- **Core Principle**: No synthetic or reconstructed artwork. The corporate identity preserves the official vector geometry from production sources (`ivsacademy.edu.vn/images/logo/logo.svg` and `ivstech.store`), optimized for modern web performance without external dependencies or remote hotlinking.
- **Corporate Logo Terminology**: `public/logos/ivs-jsc.svg` is an **IVS JSC corporate web lockup derived from the authentic IVS master mark**, combining the authentic IVS master mark + "IVS JSC" typography + corporate positioning line. It is not described as an "official legal logo", "registered corporate logo", or "legally registered brand mark" unless separate brand/legal registration evidence is formally established.

---

## 2. Asset Directory Contract & Source Mapping

Production assets are served locally from `public/`:

```text
public/
├── logos/
│   ├── ivs-jsc.svg             # IVS JSC corporate web lockup derived from the authentic IVS master mark
│   ├── ivs-mark.svg            # Standalone authentic IVS master monogram mark
│   ├── ivs-academy.svg         # Authentic IVS Academy brand lockup
│   ├── ivs-tech.svg            # Authentic IVS Tech brand lockup
│   └── ivs-tech.webp           # Optimized high-res business-unit raster mark (512x512)
├── ecosystem/
│   ├── centercare.webp         # Verified CenterCare platform mark (optimized from IVS Tech)
│   ├── qrverified.webp         # Verified QRVerified cryptographic mark (optimized from IVS Tech)
│   ├── learningcare.*          # [Pending verified vector artwork]
│   ├── teachermatch.*          # [Pending verified vector artwork]
│   ├── ivs-learn.*             # [Pending verified vector artwork]
│   └── aivy.*                  # [Pending verified vector artwork]
├── favicon.svg                 # Vector favicon derived from authentic IVS mark
├── favicon-32x32.png           # 32×32 raster favicon fallback
├── apple-touch-icon.png        # 180×180 iOS home-screen touch icon
└── social/
    └── og-default.png          # [Pending corporate creative; 1200×630]
```

### Authoritative Asset Source Verification

| Asset Identifier | Production Path | Source Origin | Classification |
|---|---|---|---|
| **IVS Master Mark** | `/logos/ivs-mark.svg` | `https://ivsacademy.edu.vn/images/logo/logo.svg` | Authentic IVS Master Emblem |
| **Corporate Web Lockup** | `/logos/ivs-jsc.svg` | Derived from authentic IVS master mark + corporate typography | Derived Corporate Web Lockup |
| **IVS Academy Brand** | `/logos/ivs-academy.svg` | `ivsacademy.edu.vn` authentic artwork | Authentic Business Unit Vector |
| **IVS Tech Brand** | `/logos/ivs-tech.svg` & `/logos/ivs-tech.webp` | `ivstech.store` repository authentic artwork | Authentic Business Unit Vector / Raster |
| **CenterCare** | `/ecosystem/centercare.webp` | Verified upstream artwork from IVS Tech platform | Verified Platform Mark |
| **QRVerified** | `/ecosystem/qrverified.webp` | Verified upstream artwork from IVS Tech platform | Verified Platform Mark |

---

## 3. Comprehensive Placement Audit

| Location | Current State | Source | Target File | Target Format | Target Dimension | Priority | Implemented / Pending |
|---|---|---|---|---|---|:---:|:---:|
| **Desktop Header** | Authentic IVS mark + HTML corporate typography (`IVS JSC` + bilingual positioning line) | `ivsacademy.edu.vn/images/logo/logo.svg` | `public/logos/ivs-mark.svg` | SVG | Height 36px (native 928×820) | P0 | **IMPLEMENTED** |
| **Mobile Header** | Authentic compact IVS mark + text `IVS JSC` | `ivsacademy.edu.vn/images/logo/logo.svg` | `public/logos/ivs-mark.svg` | SVG | 32×32px (native 928×820) | P0 | **IMPLEMENTED** |
| **Mobile Drawer** | Authentic compact IVS mark + `CORPORATE` badge | `ivsacademy.edu.vn/images/logo/logo.svg` | `public/logos/ivs-mark.svg` | SVG | 28×28px (native 928×820) | P0 | **IMPLEMENTED** |
| **Footer** | Authentic compact IVS mark on `#07111F` navy with high-contrast oval badge | `ivsacademy.edu.vn/images/logo/logo.svg` | `public/logos/ivs-mark.svg` | SVG | 32×32px (native 928×820) | P0 | **IMPLEMENTED** |
| **Favicon** | Authentic IVS monogram mark vector | `ivsacademy.edu.vn/images/logo/logo.svg` | `public/favicon.svg` | SVG | Scalable vector | P0 | **IMPLEMENTED** |
| **Apple Touch Icon** | High-density raster touch icon | Authentic IVS mark rendered via `sharp` | `public/apple-touch-icon.png` | PNG | 180×180px | P0 | **IMPLEMENTED** |
| **Organization Schema** | Absolute URL to corporate lockup in JSON-LD | Derived corporate web lockup | `public/logos/ivs-jsc.svg` | SVG | 280×48px | P0 | **IMPLEMENTED** |
| **Homepage Hero** | Intentional architectural visual layout (image-free by corporate design) | N/A (do not reuse Academy/Tech promotional banners) | N/A | N/A | N/A | P1 | **PENDING CORPORATE CREATIVE** |
| **IVS Academy Business Unit** | Authentic IVS Academy brand asset on card & detail | `images/logo/logo.svg` & `thumbnail.png` | `public/logos/ivs-academy.svg` | SVG | 280×48px (native) / 40×40px (card) | P0 | **IMPLEMENTED** |
| **IVS Tech Business Unit** | Authentic IVS Tech brand artwork on card & detail | `ivstech` repo `ivs-tech.png` (1.6 MB) | `public/logos/ivs-tech.webp` & `ivs-tech.svg` | WebP / SVG | 512×512px / 280×48px | P0 | **IMPLEMENTED** |
| **Capabilities** | Cohesive Lucide/Heroicon geometric vector line icons | Local inline SVGs | Inline SVG | SVG | 20×20px / 24×24px | P1 | **IMPLEMENTED** |
| **Ecosystem** | Verified product marks for CenterCare & QRVerified; clean UI icons for remaining | `ivstech` repo `logo-centercare.png` & `qrverified.png` | `public/ecosystem/centercare.webp`, `qrverified.webp` | WebP | 256×256px | P1 | **IMPLEMENTED** (2 verified, 4 pending) |
| **Impact Cards** | Case study contextual badges and data visualization metrics | Phase 2 architectural cards | N/A | N/A | N/A | P2 | **PENDING VERIFIED EDITORIAL MEDIA** |
| **Impact Detail Hero** | Case study technical system architecture schematics | Phase 2 case studies | N/A | AVIF / WebP | 1600×900px | P2 | **PENDING VERIFIED EDITORIAL MEDIA** |
| **News Cards** | Neutral corporate news category badges | Phase 2 news schema | N/A | N/A | N/A | P2 | **PENDING VERIFIED EDITORIAL MEDIA** |
| **News Article Hero** | Corporate press release editorial visual | Phase 2 news schema | N/A | AVIF / WebP | 1600×900px | P2 | **PENDING VERIFIED EDITORIAL MEDIA** |
| **Careers** | Corporate culture / institutional values representation | Phase 2 recruitment policy | N/A | AVIF / WebP | 1600×800px | P2 | **PENDING VERIFIED WORKPLACE MEDIA** |
| **Contact** | Channel category routing indicators | Phase 2 contact routing | Inline SVG | SVG | 20×20px | P2 | **IMPLEMENTED** |
| **404 Page** | Branded return-to-safety layout | Corporate layout | N/A | N/A | N/A | P2 | **IMPLEMENTED** |
| **Social OG** | Route-level social card plumbing enabled; defaults cleanly to summary card | Conditional metadata in `SEO.astro` | `public/social/og-default.png` | PNG | 1200×630px | P1 | **PENDING CORPORATE CREATIVE** |

---

## 4. Visual Governance & Rules

1. **Master Identity Primacy**: The corporate IVS JSC identity always has visual precedence. Business units (Academy teal, Tech blue) remain subordinate accents within their respective contexts.
2. **No Invented Visuals**: Never invent, redraw from memory, or autotrace a substitute IVS mark. All derived assets trace directly to the authentic IVS monogram emblem.
3. **No Promotional Banner Reuse**: The IVS JSC corporate homepage must not borrow educational course banners or software retail banners from `ivsacademy.edu.vn` or `ivstech.store`. The corporate hero remains image-free until an official corporate visual is commissioned.
4. **Social Card Integrity**: No fake or default social images are emitted. When a verified route image is provided via `image`, `og:image` and `twitter:image` are emitted; otherwise, the page gracefully emits `twitter:card = summary` without broken image references.
5. **Zero Hotlinking**: All core brand assets are hosted locally in `public/` and served with immutable cache headers and explicit intrinsic width/height attributes to prevent Cumulative Layout Shift (CLS).

---

## 5. Domain Governance & Deployment Scope Record

### Authoritative Domain Boundaries

- **OFFICIAL PRODUCTION TARGET**:
  `https://ivsjsc.com`
  All canonical URLs, hreflang alternates, JSON-LD Organization schema, sitemaps, and corporate identity remain exclusively bound to `https://ivsjsc.com`.

- **STAGING / PREVIEW ONLY**:
  - `https://jsc.ivstech.store`
  - `https://ivs-website.pages.dev`
  These URLs represent temporary staging and preview deployments only. They must **NEVER** become canonical targets, hreflang destinations, sitemap hosts, or production identity anchors.

### Out-Of-Scope Deployment Record

During previous execution passes, an automated deployment to Cloudflare Pages occurred:
- **Cloudflare Pages Project**: `ivs-website`
- **Temporary Preview**: `https://ivs-website.pages.dev`
- **Temporary Custom Preview**: `https://jsc.ivstech.store`

> [!WARNING]
> This deployment was executed outside the approved scope. No further deployments or Cloudflare DNS modifications are authorized for this pre-merge correction pass. The generated site code strictly maintains `https://ivsjsc.com` as the canonical production root.

---

## 6. SVG Asset Optimization Status

- **Target File**: `public/logos/ivs-mark.svg` (~118 KB)
- **Geometry Check**: Contains high-resolution vector curves directly from upstream production artwork (`ivsacademy.edu.vn/images/logo/logo.svg`).
- **Optimization Assessment**: The vector code is clean, containing only direct `<path>` definitions without unnecessary XML metadata, comments, or external fonts.
- **Safety Decision**: Further coordinate truncation or curve simplification risks path corruption, visual distortion, or boundary clipping. To preserve 100% visual fidelity and authentic brand geometry, the asset is preserved in its verified 118 KB state. Over HTTP/2+ gzip/brotli compression, transmission footprint is <20 KB.

