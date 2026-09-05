# Final Stitch Prompt — Design Freeze & Handoff

FINALIZE the existing “Sổ Bán Hàng Số / Sổ Kinh Doanh” application.

The product scope is FEATURE COMPLETE for the design phase.

DO NOT create new business modules.  
DO NOT redesign the current visual identity.  
DO NOT introduce a new design language.

Use `design.md`, `00-design-system/design-system.md`, all existing screens, and
`12-developer-handoff/developer-handoff.md` as the single source of truth.

## Objective

DESIGN QA → UX CONSISTENCY → RESPONSIVE VALIDATION → PROTOTYPE FLOW → DEVELOPER HANDOFF

## Required canvas groups

00 — DESIGN SYSTEM  
01 — HOME  
02 — SALES  
03 — INVENTORY  
04 — CASH & DEBT  
05 — DAILY CONTROL  
06 — ALERTS  
07 — TAX & LEGAL  
08 — REPORTS  
09 — SETTINGS  
10 — STATES & EDGE CASES  
11 — RESPONSIVE  
12 — DEVELOPER HANDOFF

## Validate end-to-end flows

1. Home → Sales → Cart → Payment → Cash / QR / Debt → Success → New Sale / Home
2. Inventory → Receive Stock → Supplier → Products → Payment / Debt → Confirm → Success
3. Inventory → Product Detail → Stocktake / Adjustment → Reason → Confirm → Activity History
4. Cash Book → Income / Expense → Confirm → Success
5. Debt → Customer / Supplier → Collect / Pay → Confirm → Updated Balance
6. Home → Daily Closing → Actual Cash → Reconcile → Difference → Reason → Confirm
7. Alerts → Issue → Action → Resolved
8. Tax & Obligations → Data Review → Documents / Invoices → Resolve → Report → Legal Basis

## Mandatory QA

Audit navigation, typography, spacing, button hierarchy, forms, cards, status badges,
currency/date formatting, confirmations, empty/loading/error/offline/sync/success states,
accessibility, safe areas, keyboard behavior and large-number overflow.

## Financial & inventory safety

Never silently overwrite data affecting revenue, cash, bank transfers, inventory,
debt, invoice or tax/compliance data.

Corrections must preserve history and use explicit adjustment/reversal behavior.

## Legal safety

Visually distinguish:
- Recorded system data
- Estimates
- Verified legal requirements

Do not invent tax rates, thresholds, legal deadlines or legal document numbers.
Legal rules must be configurable/versionable.

## Responsive

Source of truth: 390×844.
Validate 360×800, 375×812, 390×844, 412×915, 430×932.
Tablet 768px+ and desktop 1280px+ must expand the same product architecture.

## Final acceptance

- No dead-end flows
- Consistent navigation
- Complete state coverage where applicable
- No unsafe silent financial edits
- Inventory corrections preserve history
- Offline behavior is clear
- Tax/legal UI distinguishes data / estimate / verified requirement
- Reusable components are consolidated
- Developer handoff is complete

After this pass, STOP designing new features and hand off to engineering.
