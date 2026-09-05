# Deployment & Hosting Specification — Cloudflare Pages

> **Document Status:** Complete (Phase 0 Deployment Architecture)  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Hosting Platform:** Cloudflare Pages (Static Edge Network)  
> **Primary Domain:** `https://ivsjsc.com`  
> **Lead Architect:** Lead Solutions Architect & DevOps Lead  

---

## 1. Hosting Platform Rationale

Cloudflare Pages is selected as the production hosting platform for `ivsjsc.com` due to:
- **Global Edge Network:** 300+ Anycast points-of-presence providing sub-50ms latency across Southeast Asia, North America, and Europe.
- **Zero Server Overhead:** Zero server patching, zero container orchestration, zero maintenance windows, and automatic DDoS mitigation.
- **Atomic Git Deployments:** Every Git commit to `main` triggers a reproducible build with instant, zero-downtime atomic rollbacks.
- **Integrated Edge Functions:** Built-in Cloudflare Pages Functions (`/functions/api/*`) for serverless form ingestion without separate cloud provider overhead.

> [!IMPORTANT]
> **Phase 0 Infrastructure Status:**  
> Phase 0 is documentation only. All deployment files (`wrangler.toml`, `_headers`, `_redirects`, Pages Functions) are **PLANNED** and will be generated during Phase 1 (scaffolding), Phase 3 (API), and Phase 4 (hardening).

---

## 2. Cloudflare Pages Build Configuration (PLANNED — Phase 1/4)

### Dashboard Settings / `wrangler.toml`

```toml
name = "ivsjsc-corporate"
compatibility_date = "2026-09-01"
compatibility_flags = ["nodejs_compat"]
pages_build_output_dir = "dist"

[vars]
PUBLIC_SITE_URL = "https://ivsjsc.com"
```

### Build & Environment Variables

| Parameter | Configuration Setting | Architectural Note |
|---|---|---|
| **Framework Preset** | `Astro` | Native detection in Cloudflare Pages |
| **Build Command** | `npm run build` | Executes `astro check && astro build` |
| **Build Output Directory** | `dist` | Standard Astro static distribution folder |
| **Node.js Version** | `20.18.0` / `22.x` | Set via environment variable `NODE_VERSION=20` |
| **Package Manager** | `npm` | Uses `package-lock.json` for deterministic dependency trees |

---

## 3. URL Canonicalization & Domain Redirection (`_redirects`)

To preserve search equity, eliminate split PageRank, and guarantee a unified domain identity:
- Canonical domain is root: `https://ivsjsc.com`
- Subdomain `www.ivsjsc.com` permanently redirects to root (`301 Moved Permanently`).

### File: `public/_redirects`

```text
# Domain canonicalization (Apex Domain Enforcement)
https://www.ivsjsc.com/*  https://ivsjsc.com/:splat  301!

# Legacy route aliases & redirects
/about-us                 /about                     301
/our-businesses           /businesses                301
/academy                  /businesses/ivs-academy    301
/tech                     /businesses/ivs-tech       301
/case-studies             /impact                    301
/articles                 /news                      301
/jobs                     /careers                   301
/corporate-information    /company-information       301
```

---

## 4. Cache-Control & Asset Invalidation (`_headers`)

Cloudflare edge caching policies are declared via `public/_headers`:

```text
# Static immutable hashed assets (Astro generated JS, CSS, bundled images)
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

# Static source assets (logos, icons, illustrations)
/assets/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800

# HTML documents (Always revalidate with edge)
/*
  Cache-Control: public, max-age=0, must-revalidate

# XML Sitemaps & robots.txt
/sitemap*.xml
  Cache-Control: public, max-age=3600, must-revalidate
/robots.txt
  Cache-Control: public, max-age=3600, must-revalidate
```

---

## 5. Custom 404 Error Handling

Cloudflare Pages automatically serves `dist/404.html` with an HTTP `404 Not Found` status code for any route that does not match an existing static file.
- The 404 page is pre-rendered using `src/pages/404.astro`.
- Implements the approved institutional 404 layout from `screens/17_404`, offering clear pathways to return home, explore operating businesses, or search the directory.

---

## 6. Pre-Deployment Validation Script

Before triggering a production deployment, the automated build pipeline enforces the following sequence:

```bash
# 1. Typecheck the entire codebase
npm run typecheck      # runs "astro check"

# 2. Linting and formatting
npm run lint           # verifies code quality

# 3. Clean production static build
npm run build          # runs "astro build"

# 4. Factual integrity automated scan
node ./scripts/verify-content-integrity.mjs

# 5. Broken link & anchor check
npx link-checker ./dist
```

If any step fails, the deployment is aborted immediately, preserving the stable production state.
