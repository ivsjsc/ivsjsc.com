# Security Architecture & Edge Hardening Specification

> **Document Status:** Complete (Phase 0 Security Strategy)  
> **Project:** Official IVS JSC Corporate Website (`ivsjsc.com`)  
> **Target Environment:** Cloudflare Pages + Edge Functions  
> **Lead Architect:** Lead Solutions Architect & Security Systems Engineer  

---

## 1. Threat Model & Security Posture

As a prominent corporate portal, `ivsjsc.com` faces automated scraping, distributed denial-of-service attempts, form spam, content injection, cross-site scripting (XSS), and reputation attacks. Because the website is pre-rendered to static files, the attack surface is minimized by design:
- **No SQL/NoSQL Databases:** Zero vulnerability to SQL injection.
- **No Server Runtimes or Containers:** Zero OS-level or container escape vulnerabilities.
- **No Client Sessions or Stored Passwords:** Zero risk of session hijacking or database credential exfiltration.

### Security Infrastructure Status (Phase 0)

> [!IMPORTANT]
> **Phase 0 Documentation Status:**  
> Phase 0 represents architecture and documentation only. No production files, infrastructure, or edge functions currently exist. All security mechanisms detailed below are **PLANNED** for execution in subsequent implementation phases.

| Security Component | Status | Target Phase | Verification Method |
|---|---|---|---|
| **Content Security Policy (CSP)** | **PLANNED** | Phase 4 | Cloudflare `_headers` validation |
| **HTTP Security Headers (`_headers`)** | **PLANNED** | Phase 4 | Edge response header inspection |
| **Domain Redirects (`_redirects`)** | **PLANNED** | Phase 4 | Apex canonicalization check |
| **Cloudflare Turnstile Challenge** | **PLANNED** | Phase 3 | Client widget & token verify check |
| **Edge Rate Limiting** | **PLANNED** | Phase 3 | Sliding-window load testing |
| **Cloudflare Pages Functions** | **PLANNED** | Phase 3 | Serverless API route testing |
| **Mailer Integration** | **PLANNED** | Phase 3 | Encrypted SMTP/API dispatch verification |
| **Form Ingestion Pipeline** | **PLANNED** | Phase 3 | Payload validation & error testing |

---

## 2. HTTP Security Headers Specification (PLANNED — Phase 4)

In production, Cloudflare Pages will inject security headers via the root `public/_headers` configuration file (to be created and tested in Phase 4):

```text
/*
  # Enforce HTTPS with subdomains and HSTS preload
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload

  # Prevent MIME-type sniffing
  X-Content-Type-Options: nosniff

  # Prevent clickjacking by forbidding iframe framing
  X-Frame-Options: DENY

  # Restrict referrer leakage to origin only
  Referrer-Policy: strict-origin-when-cross-origin

  # Disable browser hardware APIs not required by a corporate portal
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()

  # Cross-Origin Protection
  Cross-Origin-Embedder-Policy: require-corp
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin

  # Content Security Policy (Strict Corporate Policy)
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https: blob:; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;
```

---

## 3. Form Submission Hardening & Delivery Governance (PLANNED — Phase 3)

The corporate portal will provide two public interaction forms:
1. **Corporate Inquiry Desk (`/contact`)**
2. **Job Candidate Submission (`/careers/[slug]`)**

### Delivery & Persistence Governance Rules
- **No Unspecified "Safe Sandbox" Mode:** Form submissions cannot run in a simulated sandbox mode without a defined persistence mechanism.
- **Zero Unvalidated Persistence:** Do not introduce KV, D1, R2, Firebase, SQL, queue storage, or any other persistence layer without a validated requirement.
- **Strict Conditional Delivery Rule:**
  ```text
  IF verified production destination is configured:
      form submission enabled (Forward via encrypted SMTP/API)
  ELSE:
      form submission remains disabled/config-required
  ```
- **Inquiry Acceptance Rule:** No user inquiry may be accepted unless its delivery or persistence path is fully defined and operational.
- **Corporate Mailbox Verification:** Do not treat `contact@ivsjsc.com` as a verified corporate email. The destination address must be configuration-driven (`CORPORATE_DESTINATION_EMAIL`). Do not publish any `@ivsjsc.com` mailbox unless explicitly verified as existing; use `[VERIFIED CORPORATE CONTACT REQUIRED]` as the public fallback token.

```text
┌─────────────────────────────────────────────────────────────┐
│                 Client Browser (React Island)               │
│ - Client-side Zod validation                                │
│ - Hidden honeypot field check                               │
│ - Invisible Cloudflare Turnstile token challenge            │
└──────────────────────────────┬──────────────────────────────┘
                               │ POST JSON
                               ▼
┌─────────────────────────────────────────────────────────────┐
│    Cloudflare Pages Function (/api/contact - PLANNED)       │
│                                                             │
│ 1. Method & Origin Guard: Reject non-POST or foreign origin │
│ 2. Edge Rate Limiter (PLANNED): Max 5 submissions / IP / hr │
│ 3. Honeypot Evaluation: If honeypot filled, silent 200 OK   │
│ 4. Turnstile Verification (PLANNED): Verify secret token    │
│ 5. Zod Payload Sanitization: Strip HTML & sanitize strings  │
│ 6. Delivery Decision:                                       │
│    ├── IF verified destination configured:                  │
│    │   Forward via encrypted SMTP / transactional API       │
│    └── ELSE:                                                │
│        Reject submission with 503 / Config Required         │
│        (Form UI renders contact-required fallback message)  │
└─────────────────────────────────────────────────────────────┘
```

### Honeypot Implementation

Forms contain an invisible input field positioned off-screen:

```html
<div style="position: absolute; left: -9999px; top: -9999px;" aria-hidden="true">
  <input type="text" name="_portal_hp_check" tabindex="-1" autocomplete="off" />
</div>
```

If `_portal_hp_check` contains any value upon submission, the edge function immediately halts execution and returns a simulated success response to confuse spambots without processing the payload.

### Cloudflare Turnstile Integration

Cloudflare Turnstile provides non-intrusive bot challenge verification without Google reCAPTCHA tracking:
- Frontend renders lightweight Turnstile widget.
- Backend edge function validates `cf-turnstile-response` token against `https://challenges.cloudflare.com/turnstile/v0/siteverify` using `TURNSTILE_SECRET_KEY`.

---

## 4. Secrets Management & Environment Isolation

| Variable Name | Scope | Security Posture |
|---|---|---|
| `PUBLIC_TURNSTILE_SITE_KEY` | Client & Server | Public site key; safe to expose in client HTML. |
| `TURNSTILE_SECRET_KEY` | Edge Functions Only | **Encrypted secret** in Cloudflare Pages dashboard. Never committed to Git. |
| `CORPORATE_DESTINATION_EMAIL`| Edge Functions Only | **Encrypted config** in Cloudflare Pages dashboard. Verified recipient mailbox; if unset, form submissions remain disabled. |
| `CORPORATE_FORWARDING_KEY` | Edge Functions Only | **Encrypted secret** in Cloudflare Pages dashboard. Transactional mailer API key. Never exposed to browser. |

> [!CAUTION]
> Under no circumstances may any API secret key, database credential, or token be prefixed with `PUBLIC_` or bundled into client-side JavaScript.

---

## 5. Third-Party Tracker & Privacy Governance

In compliance with corporate data protection standards and WCAG 2.2 privacy guidelines:
- **Zero Third-Party Advertising Pixels:** No Meta Pixel, TikTok Pixel, or third-party ad retargeting tags are loaded.
- **Privacy-Preserving Analytics:** If analytics are enabled, only first-party, cookie-less edge analytics (such as Cloudflare Web Analytics) are utilized.
- **Font Privacy:** Web fonts from Google Fonts are either self-hosted at build time or loaded without sending user-identifying cookies.
