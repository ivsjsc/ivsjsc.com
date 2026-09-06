# SEO & Metadata Architecture Specification

> **Document Status:** Production technical SEO active  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Target Production Domain:** `https://ivsjsc.com`  
> **Lead Architect:** Lead Solutions Architect & Technical SEO Lead  

---

## 1. Technical SEO Objectives & Standards

The IVS JSC corporate website is built to establish authoritative search indexing across international markets and Vietnam, positioning IVS JSC as the legitimate holding brand governing IVS Academy and IVS Tech.

### Core SEO Principles

1. **Semantic HTML5 Foundation:** Strict single `<h1>` per page, hierarchical heading sequence (`h1` → `h2` → `h3`), descriptive button/link labels, and content-bearing alt tags.
2. **Deterministic Canonical URLs:** Every URL renders a fully-qualified `<link rel="canonical" href="https://ivsjsc.com/..." />` preventing duplicate content penalties.
3. **True Bilingual Multi-Regional Tagging (`hreflang`):** Reciprocal `<link rel="alternate" hreflang="..." />` mapping between Vietnamese (`vi`) and English (`en`) pages, with `x-default` targeting the Vietnamese root.
4. **Structured Data without Fabrication:** Valid Schema.org JSON-LD models strictly reflecting verified facts. No unverified certifications or placeholder phone numbers in schema.
5. **Zero Client-Side Translation:** Bilingual content is rendered statically on dedicated distinct URL paths.

---

## 2. URL Structure & Canonical Hierarchy

| Page Type | Canonical Vietnamese Route | Canonical English Route | `og:type` |
|---|---|---|---|
| **Homepage** | `https://ivsjsc.com/` | `https://ivsjsc.com/en/` | `website` |
| **About** | `https://ivsjsc.com/about` | `https://ivsjsc.com/en/about` | `website` |
| **Businesses** | `https://ivsjsc.com/businesses` | `https://ivsjsc.com/en/businesses` | `website` |
| **IVS Academy** | `https://ivsjsc.com/businesses/ivs-academy` | `https://ivsjsc.com/en/businesses/ivs-academy` | `website` |
| **IVS Tech** | `https://ivsjsc.com/businesses/ivs-tech` | `https://ivsjsc.com/en/businesses/ivs-tech` | `website` |
| **Ecosystem Index** | `https://ivsjsc.com/ecosystem` | `https://ivsjsc.com/en/ecosystem` | `website` |
| **Ecosystem Detail**| `https://ivsjsc.com/ecosystem/[slug]` | `https://ivsjsc.com/en/ecosystem/[slug]` | `website` |
| **Impact Index** | `https://ivsjsc.com/impact` | `https://ivsjsc.com/en/impact` | `website` |
| **Case Study Detail**| `https://ivsjsc.com/impact/[slug]` | `https://ivsjsc.com/en/impact/[slug]` | `article` |
| **Newsroom** | `https://ivsjsc.com/news` | `https://ivsjsc.com/en/news` | `website` |
| **News Article** | `https://ivsjsc.com/news/[slug]` | `https://ivsjsc.com/en/news/[slug]` | `article` |
| **Careers** | `https://ivsjsc.com/careers` | `https://ivsjsc.com/en/careers` | `website` |
| **Job Detail** | `https://ivsjsc.com/careers/[slug]` | `https://ivsjsc.com/en/careers/[slug]` | `article` |
| **Contact** | `https://ivsjsc.com/contact` | `https://ivsjsc.com/en/contact` | `website` |
| **Company Info** | `https://ivsjsc.com/company-information` | `https://ivsjsc.com/en/company-information` | `website` |

---

## 3. Bilingual `hreflang` Implementation

On every page, reciprocal hreflang links are emitted inside `<head>`:

```html
<!-- Example on https://ivsjsc.com/businesses -->
<link rel="canonical" href="https://ivsjsc.com/businesses" />
<link rel="alternate" hreflang="vi" href="https://ivsjsc.com/businesses" />
<link rel="alternate" hreflang="en" href="https://ivsjsc.com/en/businesses" />
<link rel="alternate" hreflang="x-default" href="https://ivsjsc.com/businesses" />
```

```html
<!-- Example on https://ivsjsc.com/en/businesses -->
<link rel="canonical" href="https://ivsjsc.com/en/businesses" />
<link rel="alternate" hreflang="vi" href="https://ivsjsc.com/businesses" />
<link rel="alternate" hreflang="en" href="https://ivsjsc.com/en/businesses" />
<link rel="alternate" hreflang="x-default" href="https://ivsjsc.com/businesses" />
```

---

## 4. Structured Data (JSON-LD) Models

### 4.1 Master Organization Schema (Emitted on Homepage)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://ivsjsc.com/#organization",
  "name": "IVS JSC",
  "alternateName": "Công ty Cổ phần IVS",
  "url": "https://ivsjsc.com",
  "logo": "https://ivsjsc.com/logos/ivs-jsc.svg",
  "description": "Building practical systems that connect education, technology and modern operations.",
  "sameAs": [
    "https://ivsacademy.edu.vn/",
    "https://ivstech.store/"
  ],
  "subOrganization": [
    {
      "@type": "EducationalOrganization",
      "name": "IVS Academy",
      "url": "https://ivsacademy.edu.vn/"
    },
    {
      "@type": "Organization",
      "name": "IVS Tech",
      "url": "https://ivstech.store/"
    }
  ]
}
```

> [!IMPORTANT]
> Notice what is **NOT** included in the schema: fictitious ISO certifications, fake phone numbers, unverified corporate mailboxes (no `@ivsjsc.com` mailbox published unless verified), fake physical addresses, fake founding dates, or fake employee counts. Factual integrity applies strictly to JSON-LD.

### 4.2 WebSite Schema with Internal Search Reference

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://ivsjsc.com/#website",
  "url": "https://ivsjsc.com",
  "name": "IVS JSC Corporate Portal",
  "publisher": {
    "@id": "https://ivsjsc.com/#organization"
  },
  "inLanguage": ["vi", "en"],
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://ivsjsc.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}
```

### 4.3 BreadcrumbList Schema (Emitted on Nested Routes)

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Trang chủ",
      "item": "https://ivsjsc.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Hệ sinh thái",
      "item": "https://ivsjsc.com/ecosystem"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "CenterCare",
      "item": "https://ivsjsc.com/ecosystem/centercare"
    }
  ]
}
```

### 4.4 Article Schema (Emitted on News Articles)

```json
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "Architecture Overview of the CenterCare Campus Operations Engine",
  "description": "Technical analysis of distributed school management architecture and high-availability operations.",
  "datePublished": "2025-06-15T08:00:00+07:00",
  "dateModified": "2025-06-15T08:00:00+07:00",
  "author": {
    "@type": "Organization",
    "name": "IVS JSC Research Group"
  },
  "publisher": {
    "@id": "https://ivsjsc.com/#organization"
  },
  "inLanguage": "vi"
}
```

### 4.5 JobPosting Schema (Emitted on Job Details)

```json
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Senior Systems Architect",
  "description": "Lead distributed Kubernetes cluster architecture and mission-critical database synchronization.",
  "datePosted": "2025-06-01",
  "validThrough": "2025-12-31",
  "employmentType": "FULL_TIME",
  "hiringOrganization": {
    "@id": "https://ivsjsc.com/#organization"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "VN"
    }
  }
}
```

---

## 5. Social Sharing Metadata (OpenGraph & Twitter)

Every layout template injects standardized OpenGraph and Twitter card tags:

```html
<!-- Essential Primary Metadata -->
<title>{title} | IVS JSC</title>
<meta name="description" content="{description}" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />

<!-- OpenGraph (Facebook / LinkedIn) -->
<meta property="og:site_name" content="IVS JSC" />
<meta property="og:title" content="{title}" />
<meta property="og:description" content="{description}" />
<meta property="og:url" content="{canonicalUrl}" />
<meta property="og:type" content="{ogType}" />
<meta property="og:image" content="https://ivsjsc.com/assets/social/og-corporate.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:locale" content="{locale === 'vi' ? 'vi_VN' : 'en_US'}" />
<meta property="og:locale:alternate" content="{locale === 'vi' ? 'en_US' : 'vi_VN'}" />

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{title}" />
<meta name="twitter:description" content="{description}" />
<meta name="twitter:image" content="https://ivsjsc.com/assets/social/og-corporate.jpg" />
```

---

## 6. Sitemaps & Crawler Guidance (`robots.txt`)

### 6.1 `robots.txt` Specification

```text
User-agent: *
Allow: /
Disallow: /api/
Disallow: /search?*

Sitemap: https://ivsjsc.com/sitemap-index.xml
```

### 6.2 XML Sitemap Integration

The production build generates native static sitemap endpoints without an additional runtime dependency:

- `/sitemap-index.xml` references `/sitemap-pages.xml`.
- `/sitemap-pages.xml` includes canonical Vietnamese and English routes plus reciprocal `hreflang` alternates.
- News detail URLs are emitted only for records with `publicationState === 'published'`.
- Career detail URLs are emitted only for verified, public, open vacancies.
- Available editorial publication/update dates are used for `<lastmod>`; no fabricated Git-derived timestamps are generated.
- Preview hosts such as `*.pages.dev` and `jsc.ivstech.store` are never emitted as canonical sitemap URLs.
