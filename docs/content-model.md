# Content Model & Factual Integrity Specification

> **Document Status:** Complete (Phase 0 Content Discovery)  
> **Project:** IVS JSC Official Corporate Website (`ivsjsc.com`)  
> **Governing Policy:** `./design-handoff/content/CONTENT_POLICY.md`  
> **Lead Architect:** Lead Solutions Architect & Content Integrity Officer  

---

## 1. Content Governance & Authority Hierarchy

In accordance with `./design-handoff/content/CONTENT_POLICY.md`, all production copy and metadata must strictly adhere to the following 4-tier hierarchy:

1. **Tier 1 (Highest Authority):** User-supplied verified corporate and legal registration documents.
2. **Tier 2:** Explicitly verified content files located in `./content/`.
3. **Tier 3:** Current official public websites for brand and service descriptions:
   - `https://ivsacademy.edu.vn/` (Public academic programs and educator services)
   - `https://ivstech.store/` (Public technology store and digital products)
4. **Tier 4 (Lowest — Non-Authoritative):** Stitch HTML (`code.html`).  
   **Stitch HTML copy is sample/fabricated placeholder copy.** It must never be accepted as factual evidence.

---

## 2. Comprehensive Stitch Content Scrub & Risk Registry

A line-by-line inspection across all 20 canonical Stitch designs revealed numerous fabricated corporate claims, fake names, fictitious audits, and unsupported performance metrics. The following audit catalog details every detected fabrication and defines the mandatory production sanitization rule:

| Screen | Fabricated / Unsupported Claim in Stitch | Risk Level | Mandatory Production Sanitization Rule |
|---|---|---|---|
| **02_about** | Fictitious executive names: *Dr. Nguyen Van Hai*, *Tran Thi Mai Anh*, *Pham Minh Tuan*, *Le Quoc Bao* | **CRITICAL (Legal / Reputation)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Display `[VERIFIED LEADERSHIP DATA REQUIRED]` or render an institutional governance advisory statement until verified biographies are supplied. |
| **02_about** | Fictitious external audit claims: *"Deloitte Vietnam / Annual"*, *"Independent 2024 Audit by Bureau Veritas Group"* | **CRITICAL (Legal Liability)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Do not publish any Big 4 or certification body assertions without signed audit certificates. |
| **02_about**, **06_ecosystem**, **12_careers** | Fictitious ISO claims: *"ISO 9001:2015"*, *"ISO 27001 Certification"*, *"Information Security Management"* | **CRITICAL (Regulatory)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Replace with factual descriptions of institutional quality control protocols only when verified. |
| **03_businesses**, **04_business_ivs_academy**, **12_careers** | Unsupported regulatory claims: *"Cambridge Assessment Accredited"*, *"Municipal DOET Approved"*, *"MOET Baseline Criteria"* | **HIGH (Accreditation)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Use verified language from `ivsacademy.edu.vn` (e.g. "Standardized curriculum alignment", "Educator training pathways"). Avoid statutory assertions unless verified. |
| **05_business_ivs_tech**, **20_component_library** | Fictitious contact data: Phone numbers `+84 (0) 24 3800 9000`, `+84 (0) 24 0000 0000`, fake office addresses, unverified emails | **HIGH (Spam / Confusion)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Do not publish unverified contact numbers or unverified corporate mailboxes. Do not publish any `@ivsjsc.com` mailbox (including `contact@ivsjsc.com`) unless explicitly verified as existing. Use `[VERIFIED CORPORATE CONTACT REQUIRED]` or configuration-driven corporate contact. Use `[VERIFIED CORPORATE INFORMATION REQUIRED]` for missing physical addresses. |
| **02_about**, **03_businesses**, **06_ecosystem**, **14_contact**, **19_mobile_nav** | Fictitious locations: *"High-Tech Industrial Zone, Hanoi"*, *"Da Nang Campus"*, *"HCMC Campus Network"* | **MEDIUM (Misrepresentation)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Restrict references to national reach or verified operating hubs only. |
| **08_impact**, **09_case_study**, **20_component_library** | Fabricated quantitative metrics: *"45,000 Concurrent Learners"*, *"99.99% System Availability"*, *"280ms p99 latency"* | **HIGH (Compliance)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Do not transform fabricated metrics into unsupported qualitative or absolute claims (e.g., "zero session loss", "guaranteed stability", "enterprise-scale performance"). Corporate statements must not be inferred from fabricated Stitch values. Omit the claim or use `[VERIFIED OUTCOME REQUIRED]`. |
| **02_about** | Fictitious timeline milestones: *"Official Incorporation Year 2018"*, *"Pan-ASEAN Rollout 2024"* | **MEDIUM (Historical)** | **IDENTIFIED AND BLOCKED FROM PRODUCTION.** Present milestones only when backed by verified incorporation records. |

> [!IMPORTANT]
> **Factual Sanitization Terminology Policy:**  
> Phase 0 is architectural documentation only. All detected fabrications are categorized as **IDENTIFIED AND BLOCKED FROM PRODUCTION**. Actual **STRIPPED** status may only be applied after Phase 1/2 content implementation and repository-wide automated verification.

---

## 3. Missing Data Conventions & Tokens

When verified data is not supplied, templates and schemas must strictly follow these rules:

1. **Preferred Rule:** If a non-essential field has no verified value, **omit the entire field or card** from rendering.
2. **Explicit Fallback Rule:** If the design requires an institutional disclosure placeholder (such as statutory company information or leadership), use the standardized uppercase bracket tokens:
   - Corporate Contact: `[VERIFIED CORPORATE CONTACT REQUIRED]`
   - Statutory Company Information: `[VERIFIED COMPANY DATA REQUIRED]`
   - Leadership & Governance: `[VERIFIED LEADERSHIP DATA REQUIRED]`
   - Operational Outcome: `[VERIFIED OUTCOME REQUIRED]`
   - General Content: `[VERIFIED CONTENT REQUIRED]`

> [!CAUTION]
> **Corporate Email & Domain Publishing Rule:**  
> Do not treat `contact@ivsjsc.com` as a verified corporate email. Do not publish any `@ivsjsc.com` mailbox unless explicitly verified as existing. Replace unverified mailboxes with `[VERIFIED CORPORATE CONTACT REQUIRED]` or make contact endpoints strictly configuration-driven. Placeholders must render with distinct monospace metadata styling (`font-mono text-xs tracking-wider text-slate-500`) so that they are visibly identified as pending data points, rather than masquerading as published facts.

---

## 4. Structured Content Schemas (Zod Definitions)

All structured content in Astro must be governed by typed Zod schemas in `src/content/config.ts`.

### 4.1 Business Unit Schema (`BusinessUnit`)

```typescript
import { z } from 'astro:content';

export const businessUnitSchema = z.object({
  id: z.string(),
  name: z.string(), // "IVS Academy" | "IVS Tech"
  divisionType: z.enum(['Education', 'Technology']),
  tagline: z.string(),
  officialDomain: z.string().url(),
  accentColor: z.enum(['teal', 'blue']),
  shortDescription: z.string(),
  detailedDescription: z.string(),
  coreCapabilities: z.array(z.string()),
  stakeholdersServed: z.array(z.string()),
  synergyStatement: z.string(),
  order: z.number()
});
```

### 4.2 Ecosystem Entity Schema (`EcosystemEntity`)

The ecosystem model uses the **6 approved entity types** as classifications, not hierarchical tiers:
1. `Business Unit`
2. `Product`
3. `Platform`
4. `Project`
5. `Venture`
6. `Partner`

#### Relationship Governance
- Every entity must specify a formal `relationshipStatus`.
- **Do not classify an organization or entity as "Partner" unless verified.**
- **Do not imply IVS ownership without verified evidence.**

```typescript
export const ecosystemEntitySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(), // e.g. "CenterCare", "LearningCare", "TeacherMatch", "IVS Learn", "Aivy", "QRVerified"
  classification: z.enum([
    'Business Unit',
    'Product',
    'Platform',
    'Project',
    'Venture',
    'Partner'
  ]), // 6 approved entity types (classifications, not hierarchical tiers)
  relationshipStatus: z.enum([
    'owned',
    'operated',
    'client-project',
    'collaboration',
    'partner',
    'external'
  ]), // Mandatory relationship governance field
  relatedBusinessUnit: z.enum(['IVS Academy', 'IVS Tech', 'IVS JSC Master']),
  status: z.enum(['Active', 'Deployed', 'Core Stack', 'Pilot', 'Production']),
  shortDescription: z.string(),
  overview: z.string(),
  capabilities: z.array(z.string()),
  synergyDescription: z.string(),
  technicalSpecifications: z.array(z.string()).optional(),
  connectedEntities: z.array(z.string()).optional(), // Slugs of related entities
  websiteUrl: z.string().url().optional(),
  featuredOnHome: z.boolean().default(false),
  order: z.number().default(0)
});
```

### 4.3 Case Study Schema (`CaseStudy`)

Case studies must present factual operational context. **Do not derive qualitative claims from fabricated metrics.** Transforming unverified Stitch metrics (e.g. 99.99% availability, 280ms p99, 45,000 concurrent users) into qualitative claims (e.g. "zero session loss", "guaranteed stability", "enterprise-scale performance") is strictly prohibited. Omit unsupported claims or use `[VERIFIED OUTCOME REQUIRED]`.

```typescript
export const caseStudySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  sector: z.enum(['Education Delivery', 'Technology Architecture', 'Digital Operations', 'Cryptographic Integrity']),
  relatedBusinessUnit: z.enum(['IVS Academy', 'IVS Tech', 'Joint Initiative']),
  summary: z.string(),
  contextAndChallenge: z.string(),
  ivsApproach: z.string(),
  solutionDelivered: z.string(),
  qualitativeOutcome: z.string(), // Verified qualitative outcome or "[VERIFIED OUTCOME REQUIRED]"
  relatedEcosystemSlug: z.string().optional(),
  publishedDate: z.string(),
  featuredOnHome: z.boolean().default(false)
});
});
```

### 4.4 News Article Schema (`Article`)

```typescript
export const articleSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  category: z.enum(['Corporate', 'Education', 'Technology', 'Research', 'Product Updates', 'Community']),
  summary: z.string(),
  author: z.string().default('IVS JSC Corporate Secretariat'),
  publishedDate: z.date(),
  readingTimeMinutes: z.number().default(5),
  heroImage: z.object({
    src: z.string(),
    alt: z.string()
  }).optional(),
  pullQuote: z.string().optional(),
  complianceNotice: z.string().optional(),
  featured: z.boolean().default(false)
});
```

### 4.5 Career Position Schema (`Career`)

```typescript
export const careerSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(), // e.g. "Senior Systems Architect"
  division: z.enum(['Corporate Holding', 'IVS Academy', 'IVS Tech']),
  department: z.enum(['Software Engineering', 'Pedagogical Systems', 'AI & Automation', 'Operations', 'Corporate Governance']),
  location: z.string(), // "Hanoi (Hybrid)" or "[VERIFIED LOCATION REQUIRED]"
  employmentType: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']),
  strategicPurpose: z.string(),
  coreResponsibilities: z.array(z.string()),
  candidateProfile: z.array(z.string()),
  workingPrinciples: z.array(z.string()),
  isOpen: z.boolean().default(true),
  publishedDate: z.date()
});
```

### 4.6 Statutory Corporate Information Model (`CorporateInformation`)

```typescript
export interface CorporateInformation {
  legalCompanyNameVi: string; // "Công ty Cổ phần..." (verified)
  legalCompanyNameEn: string; // verified English corporate name or fallback
  businessRegistrationNumber: string; // verified registration code or placeholder
  registeredOffice: string; // verified legal address or placeholder
  corporateContactEmail: string; // Configuration-driven or "[VERIFIED CORPORATE CONTACT REQUIRED]" (Do not publish any @ivsjsc.com mailbox unless explicitly verified)
  officialWebsites: {
    corporate: string; // "https://ivsjsc.com"
    academy: string;   // "https://ivsacademy.edu.vn/"
    tech: string;      // "https://ivstech.store/"
  };
  statutoryNotices: Array<{
    title: string;
    description: string;
  }>;
}
```

---

## 5. Canonical Entity Mapping & 6 Approved Entity Types

The ecosystem taxonomy operates strictly on **6 approved entity types** (`Business Unit`, `Product`, `Platform`, `Project`, `Venture`, `Partner`). These are functional classifications, **not hierarchical tiers**.

### Relationship Governance Rules
- Every entity must define an explicit `relationshipStatus` (`owned`, `operated`, `client-project`, `collaboration`, `partner`, `external`).
- **Do not classify an organization or entity as "Partner" unless verified.**
- **Do not imply IVS ownership without verified evidence.**

The 6 canonical initial ecosystem entries are mapped accordingly:

1. **`centercare` (Platform):** Campus operations, attendance monitoring, and administrative facility coordination. Associated with IVS Tech.  
   *Relationship Status:* `operated` (Governance rule: Do not imply full corporate ownership without verified evidence).
2. **`learningcare` (Product):** Diagnostic learner progress evaluation and adaptive learning tracking. Associated with IVS Academy / Tech.  
   *Relationship Status:* `operated` (Governance rule: Internal product classification; do not claim external partner status without verification).
3. **`teachermatch` (Platform):** Verified educator credentialing and institutional matching network. Associated with IVS Academy.  
   *Relationship Status:* `collaboration` (Governance rule: Do not classify as Partner unless verified).
4. **`ivs-learn` (Product):** Enterprise LMS suite featuring structured courseware delivery and offline synchronization. Associated with IVS Academy.  
   *Relationship Status:* `operated`
5. **`aivy` (Platform):** Specialized educational AI agent utilizing curriculum embeddings for structured practice. Associated with IVS Tech.  
   *Relationship Status:* `collaboration` (Classified under approved Platform entity type; do not imply external partner affiliation unless verified).
6. **`qrverified` (Product):** Cryptographic credential verification engine ensuring tamper-evident diplomas and certificates. Associated with IVS Tech.  
   *Relationship Status:* `operated`
