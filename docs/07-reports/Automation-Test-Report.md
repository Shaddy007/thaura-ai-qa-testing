# Automation Test Report

## Implementation coverage

| Area | Implemented scenarios |
|---|---:|
| Authentication | 1 |
| Negative input | 1 |
| Contact | 3 |
| Public navigation | 1 |
| Pricing | 3 |
| Security | 2 |
| SEO | 6 |
| Developer API | 14 |
| Total | 31 |

## Recorded execution results

| Metric | Recorded value |
|---|---|
| Report start (UTC) | 2026-09-15T18:32:44.118000+00:00 |
| Report duration | 12.749 seconds |
| Browser projects | Chromium, Firefox, WebKit |
| Recorded test instances | 6 |
| Passed | 6 |
| Failed | 0 |

| Original security scenario | Browser projects | Passed |
|---|---|---:|
| HTTP to HTTPS redirection | Chromium, Firefox, WebKit | 3 |
| Baseline security response headers | Chromium, Firefox, WebKit | 3 |

The source security-header assertion required HSTS presence; other header values were logged. The refactored header test has stronger requirements, and its outcomes are not established by the original report.

This report preserves the available execution evidence. The 31 implemented scenarios and 65 configured test instances are separate from the six recorded executions. They are not added to the 48 documented project checks. No live runs, mock runs or additional API outcomes are claimed in this update.

[Recorded results](../../evidence/automation/recorded-security-results.json) · [Framework notes](../../automation/README.md)
