# Screen Inventory & Coverage

## 00 — Design System
- Design System specification ✅
- Logo reference ✅

## 01 — Home
- Home / Hôm nay ✅

## 02 — Sales
- Sales / POS ✅
- Cash payment ✅
- QR payment / success ✅
- Separate debt-payment screen: not present as standalone export; validate in Stitch if required ⚠️

## 03 — Inventory
- Inventory ✅
- Receive Stock ✅
- Product Detail / Stocktake ✅
- Separate Expiry screen: not present as standalone export ⚠️

## 04 — Cash & Debt
- Cash Book ✅
- Income / Expense ✅
- Separate Debt detail screen: not present as standalone export ⚠️

## 05 — Daily Control
- Daily Closing ✅
- Separate Activity History screen: specified but not present as standalone export ⚠️

## 06 — Alerts
- Alert Center ✅

## 07 — Tax & Legal
- Tax & Obligations ✅
- Data Review ✅
- Separate Documents / Invoices / Legal Basis screens: represented in requirements/handoff but not standalone exports ⚠️

## 08 — Reports
- Business Reports ✅

## 09 — Settings
- More / Settings ✅
- Detailed sub-settings screens are specified but not standalone exports ⚠️

## 10 — States & Edge Cases
- State matrix documentation ✅
- Error catalog ✅
- Empty states ✅
- Financial safety rules ✅

## 11 — Responsive
- Mobile rules ✅
- Tablet/Desktop rules ✅

## 12 — Developer Handoff
- Stitch-generated developer handoff ✅
- Flow map ✅
- Data behavior notes ✅
- Acceptance checklist ✅

`⚠️` does not mean a new screen must automatically be created. It means the final QA pass should
confirm whether the behavior is already covered by a state/sheet/detail within an existing screen or
requires a standalone frame.
