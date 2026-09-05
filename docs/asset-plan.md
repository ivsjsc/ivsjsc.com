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

---

## 7. Gallery Media Asset Inventory & Audit (Branch `feat/gallery-media-integration`)

This inventory documents the audit and selective integration of official, authentic IVS imagery from the IVS Academy Gallery (`https://ivsacademy.edu.vn/gallery.html`, repository `https://github.com/ivsjsc/ivsacademy`).

### 7.1 Implemented Production Media Assets

| PAGE / SECTION | SOURCE IMAGE | SOURCE URL/PATH | LOCAL FILE | PURPOSE | FORMAT | DIMENSIONS | ORIGINAL SIZE | OPTIMIZED SIZE | STATUS | RATIONALE |
|---|---|---|---|---|---|---|---|---|:---:|---|
| **About / Corporate Profile** | `images/pages/ivscelestech/ivs.jpg` | `ivsacademy:images/pages/ivscelestech/ivs.jpg` | `/media/about/mission-vision.webp` | Mission & Vision institutional plaque | WebP + AVIF | 1200×800 | 114.8 KB | 35.4 KB (WebP) / 34.5 KB (AVIF) | **IMPLEMENTED** | Authentic engraved silver plaque of IVS JSC Mission & Vision, reinforces institutional credibility without false claims. |
| **About / Social OG** | `images/pages/ivscelestech/ivs.jpg` | `ivsacademy:images/pages/ivscelestech/ivs.jpg` | `/media/about/og-about.webp` | OpenGraph & Twitter preview card for `/about` | WebP | 1200×630 | 114.8 KB | 25.7 KB (WebP) | **IMPLEMENTED** | Contextual corporate social preview card. |
| **Home / Who We Are** | `images/pages/ivs_solutions.jpg` | `ivsacademy:images/pages/ivs_solutions.jpg` | `/media/home/solutions-overview.webp` | Corporate solutions and collaborative engineering environment | WebP + AVIF | 1200×675 | 103.8 KB | 51.2 KB (WebP) / 54.9 KB (AVIF) | **IMPLEMENTED** | Displays authentic corporate IVS SOLUTIONS installation and collaborative meeting area. |
| **Businesses / Academy (Card & Detail)** | `images/pages/daotao-nn-kn.jpg` | `ivsacademy:images/pages/daotao-nn-kn.jpg` | `/media/businesses/academy/training-overview.webp` | Academy instructional campus & training session visual | WebP + AVIF | 1037×727 | 147.4 KB | 101.1 KB (WebP) / 114.3 KB (AVIF) | **IMPLEMENTED** | Authentic IVS Academy instructional facility and language/skills training. |
| **Businesses / Academy Social OG** | `images/pages/daotao-nn-kn.jpg` | `ivsacademy:images/pages/daotao-nn-kn.jpg` | `/media/businesses/academy/og-academy.webp` | OpenGraph & Twitter card for `/businesses/ivs-academy` | WebP | 1200×630 | 147.4 KB | 81.9 KB (WebP) | **IMPLEMENTED** | Contextual social card for the education division. |
| **Businesses / Academy Faculty** | `images/pages/daotao-gv.jpg` | `ivsacademy:images/pages/daotao-gv.jpg` | `/media/businesses/academy/faculty-training.webp` | Faculty training & pedagogical development session | WebP + AVIF | 698×652 | 32.6 KB | 15.8 KB (WebP) / 15.8 KB (AVIF) | **IMPLEMENTED** | Real IVS Academy faculty development session; no role claims made. |
| **Businesses / Academy Community** | `images/pages/talktask.jpg` | `ivsacademy:images/pages/talktask.jpg` | `/media/businesses/academy/talktask.webp` | Talk & Task student community engagement | WebP + AVIF | 1200×500 | 108.6 KB | 53.9 KB (WebP) / 66.3 KB (AVIF) | **IMPLEMENTED** | Student communication club banner asset. |
| **Businesses / Tech (Card & Detail)** | `images/pages/aiphoto.jpg` | `ivsacademy:images/pages/aiphoto.jpg` | `/media/businesses/tech/digital-solutions.webp` | R&D, artificial intelligence & digital engineering | WebP + AVIF | 1194×800 | 184.4 KB | 93.5 KB (WebP) / 108.0 KB (AVIF) | **IMPLEMENTED** | Professional software engineer interacting with digital cloud/AI systems. |
| **Businesses / Tech Social OG** | `images/pages/aiphoto.jpg` | `ivsacademy:images/pages/aiphoto.jpg` | `/media/businesses/tech/og-tech.webp` | OpenGraph & Twitter card for `/businesses/ivs-tech` | WebP | 1200×630 | 184.4 KB | 66.7 KB (WebP) | **IMPLEMENTED** | Contextual social card for technology division. |
| **Businesses / Tech Systems** | `images/pages/englishlearners/2.jpg` | `ivsacademy:images/pages/englishlearners/2.jpg` | `/media/businesses/tech/platform-analytics.webp` | EdTech software platform & analytics interface | WebP + AVIF | 1200×800 | 151.1 KB | 47.1 KB (WebP) / 57.0 KB (AVIF) | **IMPLEMENTED** | Modern software dashboard interface illustrating digital platform capabilities. |
| **Careers / Index & Detail** | `images/pages/careers/career.jpg` | `ivsacademy:images/pages/careers/career.jpg` | `/media/careers/career-hero.webp` | Workplace culture and collaborative team environment | WebP + AVIF | 1024×624 | 110.9 KB | 43.8 KB (WebP) / 52.4 KB (AVIF) | **IMPLEMENTED** | Authentic IVS career artwork showing professionals collaborating; explicitly prioritized by prompt. |
| **Careers / Social OG** | `images/pages/careers/career.jpg` | `ivsacademy:images/pages/careers/career.jpg` | `/media/careers/og-careers.webp` | OpenGraph & Twitter card for `/careers` | WebP | 1200×630 | 110.9 KB | 41.9 KB (WebP) | **IMPLEMENTED** | Contextual social card for careers portal. |
| **Contact / Header Banner** | `images/pages/ivs-contact-banner.jpg` | `ivsacademy:images/pages/ivs-contact-banner.jpg` | `/media/contact/contact-banner.webp` | Official inquiry routing portal banner | WebP + AVIF | 1280×296 | 31.1 KB | 13.3 KB (WebP) / 15.6 KB (AVIF) | **IMPLEMENTED** | Authentic architectural banner with centered contact motif; explicitly prioritized by prompt. |
| **Contact / Social OG** | `images/pages/ivs-contact-banner.jpg` | `ivsacademy:images/pages/ivs-contact-banner.jpg` | `/media/contact/og-contact.webp` | OpenGraph & Twitter card for `/contact` | WebP | 1200×630 | 31.1 KB | 16.3 KB (WebP) | **IMPLEMENTED** | Contextual social card for corporate inquiry portal. |
| **Ecosystem / IVS Learn** | `images/pages/englishlearners/1.jpg` | `ivsacademy:images/pages/englishlearners/1.jpg` | `/media/ecosystem/ivs-learning-portal.webp` | IVS Learn LMS interface overview | WebP + AVIF | 1200×675 | 160.5 KB | 31.0 KB (WebP) / 35.8 KB (AVIF) | **IMPLEMENTED** | Digital learning system user interface preview. |
| **News / Corporate Strategy** | `images/pages/ivs_solutions.jpg` | `ivsacademy:images/pages/ivs_solutions.jpg` | `/media/news/corporate-strategy.webp` | Featured hero visual for article `ivs-corporate-strategy-2026` | WebP + AVIF | 1200×675 | 103.8 KB | 51.2 KB (WebP) / 54.9 KB (AVIF) | **IMPLEMENTED** | Represents corporate alignment between training and software solutions. |
| **News / Tech Education** | `images/pages/daotao-nn-kn.jpg` | `ivsacademy:images/pages/daotao-nn-kn.jpg` | `/media/news/tech-education.webp` | Featured hero visual for article `tech-education-trends-vietnam` | WebP + AVIF | 1037×675 | 147.4 KB | 94.7 KB (WebP) / 111.4 KB (AVIF) | **IMPLEMENTED** | Represents practical training and classroom capstone execution. |
| **News / Digital Operations** | `images/pages/englishlearners/2.jpg` | `ivsacademy:images/pages/englishlearners/2.jpg` | `/media/news/digital-operations.webp` | Featured hero visual for article `digital-operations-in-education` | WebP + AVIF | 1200×675 | 151.1 KB | 45.0 KB (WebP) / 53.6 KB (AVIF) | **IMPLEMENTED** | Represents operations dashboard and classroom administrative automation. |
| **News / Social OG** | `images/pages/englishlearners/2.jpg` | `ivsacademy:images/pages/englishlearners/2.jpg` | `/media/news/og-news.webp` | OpenGraph & Twitter card for `/news` | WebP | 1200×630 | 151.1 KB | 40.2 KB (WebP) | **IMPLEMENTED** | Contextual social card for newsroom archive. |
| **Impact / Campus Operations** | `images/pages/ivscelestech/noithat-ieltsstation.jpg` | `ivsacademy:images/pages/ivscelestech/noithat-ieltsstation.jpg` | `/media/impact/campus-operations.webp` | Case study hero for `campus-operations-modernization` | WebP + AVIF | 1200×675 | 181.4 KB | 111.8 KB (WebP) / 136.9 KB (AVIF) | **IMPLEMENTED** | Real modern instructional campus interior; verificationState strictly remains configured. |
| **Impact / Pedagogy Training** | `images/pages/daotao-nn-kn.jpg` | `ivsacademy:images/pages/daotao-nn-kn.jpg` | `/media/impact/pedagogy-training.webp` | Case study hero for `competency-based-pedagogy` | WebP + AVIF | 1037×675 | 147.4 KB | 94.7 KB (WebP) / 111.4 KB (AVIF) | **IMPLEMENTED** | Real applied classroom training; verificationState strictly remains configured. |
| **Impact / EOV Award** | `images/pages/eov2025/eov2025award.jpg` | `ivsacademy:images/pages/eov2025/eov2025award.jpg` | `/media/impact/eov-award.webp` | Authentic English Olympics of Vietnam award ceremony stage | WebP + AVIF | 1024×576 | 116.5 KB | 86.8 KB (WebP) / 106.6 KB (AVIF) | **IMPLEMENTED** | Authentic regional academic competition milestone; verificationState strictly remains configured. |

---

### 7.2 Rejected Candidates Audit & Rationale

| SOURCE IMAGE | PROPOSED PLACEMENT | RESOLUTION | RATIONALE |
|---|---|:---:|---|
| `images/pages/ivs_solutions.jpg` | Homepage Corporate Hero | **REJECTED** | Meeting room interior with people at a table risks falsely implying an official headquarters or specific client meeting. Rule 5 stipulates preserving the image-free corporate hero unless an image universally represents Education, Technology, and Digital Innovation without false claims. |
| `images/pages/ivscelestech/ivs.jpg` | Homepage Corporate Hero | **REJECTED** | While high quality, this engraved plaque of Mission & Vision text is better suited as an institutional narrative asset in About Us rather than a full-bleed corporate hero. |
| `images/games/ivslibrary.jpg` | Homepage Corporate Hero | **REJECTED** | Cartoon 2D illustration unsuitable for enterprise B2B / corporate positioning. |
| `images/pages/footer.jpg` | Corporate Footer Background | **REJECTED** | Placing a photograph behind footer links severely degrades WCAG AA text contrast against the `#07111F` navy palette. Current clean navy footer is preserved. |
| `images/pages/ivs-kindergarten.jpg` | Corporate Homepage | **REJECTED** | Specialized kindergarten banner, misleading if presented as general corporate operations. |
| `images/pages/haynoi_banner.jpg` | Corporate Sections | **REJECTED** | Event-specific promotional banner with prominent non-removable typography baked into pixels. |
| `images/pages/litigation_consulting.jpg` | Corporate Services | **REJECTED** | Legal/litigation consulting is not part of the active core education/tech business units of IVS JSC. |
| `images/banners/ivstech.png` | Corporate Sections | **REJECTED** | Massive 1.9 MB non-responsive composite graphic with baked-in text; superseded by optimized SVGs and WebP derivatives. |
| `images/pages/novels/*` | Corporate Sections | **REJECTED** | Creative writing / publishing project assets out of scope for corporate foundation. |
| `images/pages/healths/*` | Corporate Sections | **REJECTED** | Wellness / health assets unrelated to IVS corporate scope. |

---

### 7.3 Pending Image Requirements

| ASSET IDENTIFIER | PROPOSED ROUTE | STATUS | TARGET SPECIFICATION |
|---|---|:---:|---|
| **Corporate Default Social Card** | `https://ivsjsc.com` (Master default) | **PENDING** | 1200×630px PNG/WebP with authoritative IVS mark + bilingual corporate lockup on `#07111F` navy background. |
| **LearningCare Platform Vector** | `/ecosystem/learningcare` | **PENDING** | Native vector SVG mark for LearningCare LMS platform. |
| **TeacherMatch Platform Vector** | `/ecosystem/teachermatch` | **PENDING** | Native vector SVG mark for TeacherMatch platform. |
| **Aivy AI Assistant Vector** | `/ecosystem/aivy` | **PENDING** | Native vector SVG mark for Aivy EdTech assistant. |


