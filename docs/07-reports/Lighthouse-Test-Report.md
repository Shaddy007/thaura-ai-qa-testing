# Lighthouse Test Report

## Scope and result

| Field | Details |
|---|---|
| Application | Thaura AI |
| Scope | SCP-012 — Lighthouse performance |
| Check | TC-040 |
| Finding | D-006 — Degraded mobile performance |
| Assessment result | Failed |

The recorded assessment describes audits on key pages. The available results are a desktop/mobile comparison, not individual reports for each route. The scores are corroborated by the saved screenshots; detailed timing values are taken from the assessment and defect records.

## Recorded measurements

| Metric | Desktop | Mobile | Assessment target |
|---|---:|---:|---|
| Performance | 64/100 | 45/100 | Mobile 70+ |
| Accessibility | 100/100 | 100/100 | — |
| Best Practices | 100/100 | 100/100 | — |
| SEO | 100/100 | 100/100 | — |
| Largest Contentful Paint (LCP) | 2.4 s | 4.6 s | Below 2.5 s |
| Total Blocking Time (TBT) | 120 ms | 640 ms | Below 200 ms |
| First Contentful Paint (FCP) | — | 2.8 s | — |
| Cumulative Layout Shift (CLS) | 0.000 | 0.000 | — |

A dash denotes an unreported value or target. The mobile score is 19 points lower than the desktop score. Mobile LCP and TBT exceed the assessment targets. The desktop performance score is also below 70, although the recorded target is for mobile.

## Finding and recommendation

D-006 remains a performance finding (Medium, P2, recorded status Open). Investigate main-thread work, JavaScript execution and resource loading using a controlled mobile trace before attributing the issue to a particular cause. Hydration cost was suggested in the assessment but is not established by the available evidence.

## Evidence

- [Mobile screenshot](../../evidence/defects/D-006-01.jpeg)
- [Desktop screenshot](../../evidence/defects/D-006-02.jpeg)
- [Recorded metrics](../../performance/lighthouse/recorded-lighthouse-results.json)
- [Defect register](../05-defect-management/Defect-Register.xlsx)

The screenshots are associated with D-006 based on their content. Raw Lighthouse HTML/JSON exports, exact audit profiles and separate route-level results are unavailable. The targets are assessment criteria rather than verified contractual requirements. No new audit was performed for this report.
