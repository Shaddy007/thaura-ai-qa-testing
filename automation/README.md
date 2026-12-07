# Thaura AI Playwright Automation

## Overview

A JavaScript Playwright refactor of the eight source specifications, with page objects, shared fixtures, data-driven scenarios and a separate API client. The target is the actual Thaura AI application, not a mock. This portfolio update does not execute live tests.

## Local verification

From the project root, install the recorded Playwright dependency (`npm install -D @playwright/test@1.63.0`) if it is not already installed. Run `npm run test:list:ui`, `npm run test:list:api`, or `npm run test:list` to discover the scenarios. Browsers are not needed for discovery. The global setup intentionally blocks live execution. Review and obtain authorization before enabling live tests, particularly billable API and concurrency tests. Credentials must be supplied privately via environment variables, never committed; the `.env.example` documents names only (it is not automatically loaded).

| Coverage | Unique scenarios | Projects |
|---|---:|---|
| UI / website | 17 | Chromium, Firefox, WebKit |
| Developer API | 14 | API |
| Total | 31 | 65 configured instances |

## Organization

- `pages/`: authentication, contact and pricing page objects.
- `fixtures/`: reusable Playwright fixtures.
- `data/`: source-based test inputs, routes and API payloads.
- `utils/`: API client and response assertions.
- `tests/ui/` and `tests/api/`: eight test specifications.

## Refactor decisions and limitations

- D-002 is now a regression assertion against the expected email-step behavior rather than an assertion that the known bug occurs.
- Contact form checks inspect native validity and field values without sending a message. They do not establish backend sanitization or submission behavior.
- Pricing assertions check recorded price values and CTA availability without purchases. Discount arithmetic uses recorded values, not a live billing calculation. Prices may change.
- SEO and baseline header checks now require fields that were previously only logged or conditionally checked. Metadata uniqueness across pages and absence of exploitable vulnerabilities are not established.
- The route list preserves the original automation source, including `/home`. The assessment report instead lists `/careers`; the two inventories are not interchangeable.
- The API user-parameter assertion now expects HTTP 200 instead of merely not 400. Neither result proves the parameter is ignored internally. Token cap and token accounting assertions do not conclusively prove parameter precedence. The concurrency assertion does not establish the exact threshold.
- Credentials are environment-variable references; the zero-balance key is distinct from the funded key. No actual API key is included. Incorrect API defect references were removed.
- No new browser/API execution results are assigned. Locators and stronger assertions require authorized runtime verification.

## Recorded execution evidence

See [Automation Test Report](../docs/07-reports/Automation-Test-Report.md) and [recorded security results](../evidence/automation/recorded-security-results.json). The saved report contains two original security scenarios across three browser projects. It does not establish execution of the refactored checks or the other scenarios.
