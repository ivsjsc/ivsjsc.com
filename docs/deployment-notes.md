# Deployment Notes & Domain Governance

## 1. Domain Architecture & Governance

### OFFICIAL PRODUCTION TARGET
```text
https://ivsjsc.com
```

All canonical URLs, OpenGraph metadata, JSON-LD structured data (`Organization` schema, `WebSite` schema, `NewsArticle` schema, `BreadcrumbList`), sitemaps, and hreflang alternates are strictly bound to `https://ivsjsc.com`.

### STAGING / PREVIEW ONLY
```text
https://jsc.ivstech.store
https://ivs-website.pages.dev
```

These endpoints are strictly designated as temporary previews and staging targets.
**Governance Rules for Staging/Preview Domains:**
- Must **NEVER** become canonical URLs (`rel="canonical"`)
- Must **NEVER** become hreflang destinations
- Must **NEVER** become Organization URL or logo host in JSON-LD
- Must **NEVER** become sitemap host
- Must **NEVER** become OpenGraph or Twitter card canonical hosts
- Must **NEVER** be described as the official corporate production domain of IVS JSC

---

## 2. Out-Of-Scope Deployment Record

During execution passes prior to this pre-merge review pass, an automated deployment command was run targeting Cloudflare Pages:

- **Cloudflare Pages Project**: `ivs-website`
- **Temporary Preview**: `https://ivs-website.pages.dev`
- **Temporary Custom Preview**: `https://jsc.ivstech.store`
- **Official Production Target**: `https://ivsjsc.com`

**Audit Finding**: This deployment was executed outside the approved task scope.
**Remediation & Directive**:
1. No further deployments are permitted during this pre-merge pass.
2. No Cloudflare DNS configurations or zone records may be altered.
3. Neither `ivs-website.pages.dev` nor `jsc.ivstech.store` represents the production domain of IVS JSC.
4. All build scripts, metadata generation, and quality gates enforce zero leakage of staging domains into production artifacts.
