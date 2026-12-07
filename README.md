# Thaura AI — Software Quality Assurance Portfolio

An independent QA project covering manual assessment, API testing, Playwright automation and web quality evaluation of [Thaura AI](https://thaura.ai/). The portfolio organizes requirements, test checks, findings and supporting evidence across the software testing life cycle.

## Assessment at a glance

| Metric | Count |
| --- | --- |
| Requirements | 68 |
| Test modules | 17 |
| Documented test checks | 48 |
| Passed | 42 |
| Failed | 6 |
| Recorded check pass rate | 87.5% |
| Logged defect records | 7 |
| Observations | 1 |

The 48 checks are organized from the assessment records, not independently numbered raw execution events. The 17 modules represent coverage areas. API checks are included in the 48; automation instances and load samples are separate measures and are not added to this total.

## Coverage

- Authentication, session management, message quota, file handling, memory and Incognito behavior.
- Developer API authentication, billing restrictions, parameter validation and response handling.
- Public navigation, contact form, pricing, SEO, security headers and performance.

## Project deliverables

| Area | Review |
| --- | --- |
| Planning | [Project Scope](docs/01-planning/Project-Scope.md) · [Test Plan](docs/01-planning/Test-Plan.md) · [Risk Assessment](docs/01-planning/Risk-Assessment.md) · [Environment](docs/01-planning/Test-Environment.md) |
| Requirements | [Requirement Catalogue](docs/02-requirements/Requirement-Catalogue.md) |
| Test design | [Functional Test Suite](docs/03-test-design/Functional-Test-Suite.xlsx) · [Test Data Matrix](docs/03-test-design/Test-Data-Matrix.xlsx) |
| Execution | [Test Execution Report](docs/04-test-execution/Test-Execution-Report.md) |
| Defect management | [Defect Register](docs/05-defect-management/Defect-Register.xlsx) |
| API | [Test Cases](api-testing/documentation/API-Test-Cases.xlsx) · [API Report](api-testing/documentation/API-Test-Report.md) · [Postman Collection](api-testing/postman/Thaura-API.postman_collection.json) |
| Automation | [Framework](automation/README.md) · [Automation Report](docs/07-reports/Automation-Test-Report.md) |
| Performance | [JMeter Plan](performance/jmeter/Thaura-Load-Test.jmx) · [Metrics](performance/jmeter/Performance-Metrics.xlsx) · [Report](docs/07-reports/Performance-Test-Report.md) |
| Web quality | [Lighthouse](docs/07-reports/Lighthouse-Test-Report.md) · [SEO](docs/07-reports/SEO-Test-Report.md) · [Security](docs/07-reports/Security-Baseline-Report.md) |
| Traceability | [Requirement Traceability Matrix](docs/06-traceability/Requirement-Traceability-Matrix.xlsx) |
| Tooling security | [Dependency Security Review](docs/07-reports/Dependency-Security-Review.md) |
| Final reporting | [Summary](docs/07-reports/Test-Summary-Report.md) · [Closure](docs/07-reports/Test-Closure-Report.md) |

## Automation framework

JavaScript and Playwright with page objects, reusable fixtures, data-driven tests, API client utilities and separate browser/API projects.

The refactored Playwright suite implements 31 scenarios (17 UI and 14 API). Local discovery listed 65 instances in eight spec files across Chromium, Firefox, WebKit and the API project. The available original execution report records six successful security test instances (two scenarios across three browsers), not execution of the refactored suite.

### Local discovery

From the repository root, using Node.js and npm:

```bash
npm ci
npm run test:list
```

Discovery does not send live requests. Live execution is intentionally guarded. Supply credentials only in private environment variables for separately authorized testing; never commit actual API keys.

## Key findings

| ID | Finding | Severity | Check |
| --- | --- | --- | --- |
| D-001 | Quota reset countdown differs from documented window | Medium | TC-010 |
| D-002 | Invalid email error appears on the subsequent Name screen | Medium | TC-005 |
| D-003 | Incomplete cross-chat memory retrieval | Medium | TC-019 |
| D-004 | Direct `/api` navigation returns raw HTTP 401 instead of redirecting | Low | TC-048 |
| D-005 | Web server version token exposed in response headers | Low | TC-045 |
| D-006 | Mobile Lighthouse performance score of 45/100 versus desktop 64/100 | Medium | TC-040 |
| D-007 | Social share image optimization recommendation | Trivial | — |
| INFO-001 | Logout localized to the current browser session | Info | — |

Six checks failed; the seventh defect record is an optimization recommendation. The observation is separate. Recorded defect statuses are open; current reproduction and resolution have not been verified. See the [defect register](docs/05-defect-management/Defect-Register.xlsx) and [screenshots](evidence/defects/).

## Performance highlights

JMeter: 20 threads, 600 reported samples, 0.00% reported errors and 278 ms average response. Lighthouse: 64/100 desktop performance and 45/100 mobile performance. See the individual reports for conditions and limitations.

## Evidence boundaries

The original results describe the recorded test conditions, not current product behavior or a release approval. The quota evidence establishes a displayed countdown mismatch, not elapsed reset duration. Incomplete memory recall is not proof of data loss. A raw 401 and server version disclosure are assessment findings, not proof of exploitable defects. D-007 is an optimization recommendation; INFO-001 is an observation. The JMeter report records 600 samples while the saved plan configures 300 sampler invocations; the raw JTL is unavailable. Raw Lighthouse exports are unavailable. RTM links were reviewed and targeted corrections applied; linkage does not establish complete requirement verification.

## Tools

Playwright · JavaScript · Postman · Apache JMeter · Lighthouse · ExcelJS · Markdown

The repository was pushed to GitHub and its committed snapshot reviewed. ExcelJS 4.4.0 is pinned for workbook tooling; seven moderate dependency findings remain unresolved (see the linked review). Public sharing requires confirmation of original credential revocation, evidence confidentiality and permission to share the assessment materials. This project is an independent assessment, not an official Thaura AI release certification.
