# Security Baseline Report

## Scope

The assessment covers HTTPS transport and baseline response headers (SCP-015), observable public input handling and sensitive information exposure (SCP-016), and browser-facing gateway behavior (SCP-017). It is not a penetration test.

## Recorded response headers

| Control | Recorded value | Assessment |
|---|---|---|
| HTTPS | HTTP navigation ended at `https://thaura.ai/` | Successful |
| Strict-Transport-Security | `max-age=31536000; includeSubDomains` | Present |
| X-Frame-Options | `DENY` | Present |
| X-Content-Type-Options | `nosniff` | Present |
| Referrer-Policy | `strict-origin-when-cross-origin` | Present |
| Content-Security-Policy | Present; `script-src` permits `unsafe-inline` | Hardening consideration |
| Server | `nginx/1.28.1` | D-005 — version disclosure |

The header values and final HTTPS destination are corroborated by saved console logs across all three browser projects. The assessment additionally records 301/308 redirection, Secure/HttpOnly/SameSite=Lax cookies, and no observed unsafe reflection, server errors or sensitive values in inspected client surfaces. These additional observations are not established by the six saved automation executions.

## Saved automation execution

| Scenario | Chromium | Firefox | WebKit |
|---|---|---|---|
| HTTP to HTTPS redirection | Passed | Passed | Passed |
| Baseline security response headers | Passed | Passed | Passed |

**Total: 6 executed instances, 6 Passed, 0 Failed.** The saved report started on 2026-09-15 at 18:32:44 UTC (2026-09-16 at 00:32:44 Asia/Dhaka). The original redirection assertion checked the final HTTPS URL, and the header assertion checked HSTS presence. Other headers were logged, not individually asserted. No execution of the refactored suite is claimed.

## Related findings

| ID | Recorded observation | Classification | Related check |
|---|---|---|---|
| D-005 | Server version disclosed | Security Hardening | TC-045 |
| D-004 | Unauthenticated `/api` returns raw HTTP 401 | Routing / Usability | TC-048 |

D-005 does not establish an exploitable vulnerability. D-004 fails the recorded browser-friendly routing criterion, but a 401 response may be correct for a protected API endpoint. CSP `unsafe-inline` is a residual hardening consideration, not a newly logged defect. Recommendations are to review version disclosure, evaluate CSP requirements and clarify intended browser-facing routing behavior before changing the application.

## Evidence and limitations

- [Extracted security console output](../../evidence/automation/recorded-security-headers.json)
- [Saved execution summary](../../evidence/automation/recorded-security-results.json)
- [Security automation implementation](../../automation/tests/ui/security.spec.js)
- [Defect register](../05-defect-management/Defect-Register.xlsx)

The original evidence gallery labels the two Lighthouse screenshots under D-005. They show performance audits rather than server headers and are associated with D-006 in this portfolio. D-005 is instead supported by the saved console logs. No new security requests were sent. No current vulnerability, remediation or full security compliance claim is made.
