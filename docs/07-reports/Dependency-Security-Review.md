# Dependency Security Review

## 1. Review Overview

This document records the dependency security assessment performed on the
Thaura AI QA Testing project and its supporting development tools.

| Field | Details |
|---|---|
| Project | Thaura AI QA Testing |
| Review Date | 07 December 2026 |
| Assessment Tool | npm audit |
| Package Manager | npm |
| Assessment Scope | Project tooling dependencies |
| Packages Audited | 197 |
| Remediation Status | Open - Remediation Deferred |

## 2. Vulnerability Summary

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 0 |
| Moderate | 7 |
| Low | 0 |
| Total | 7 |

The assessment identified seven moderate-severity findings associated
with direct and transitive dependencies. No high or critical findings
were reported by npm audit at the time of assessment.

## 3. Dependency Inventory

| Package | Installed Version |
|---|---|
| exceljs | 4.4.0 |
| archiver | 5.3.2 |
| archiver-utils | 2.1.0 / 3.0.4 |
| glob | 7.2.3 |
| uuid | 8.3.2 |
| zip-stream | 4.1.1 |
| rimraf | 2.7.1 |
| unzipper | 0.10.14 |
| fstream | 1.0.12 |

## 4. Identified Vulnerabilities

### DEP-001 - Glob Ignore Pattern Bypass

| Field | Details |
|---|---|
| Package | glob |
| Installed Version | 7.2.3 |
| Affected Versions | <=14.0.5 |
| Severity | Moderate |
| Advisory | GHSA-c6wh-w8c3-cv3g |
| Status | Open |

The vulnerability involves absolute ignore patterns being silently
bypassed when the root or current working directory contains braces.

The package is introduced through transitive dependencies associated
with ExcelJS and its supporting archive utilities.

Reference:
https://github.com/advisories/GHSA-c6wh-w8c3-cv3g

### DEP-002 - UUID Buffer Bounds Validation

| Field | Details |
|---|---|
| Package | uuid |
| Installed Version | 8.3.2 |
| Affected Versions | <11.1.1 |
| Severity | Moderate |
| Advisory | GHSA-w5hq-g745-h8pq |
| Status | Open |

The vulnerability involves missing buffer bounds validation in UUID
version 3, version 5, and version 6 operations when an output buffer
is provided.

The vulnerable package is introduced through ExcelJS. Whether the
affected operations are exercised by this project has not been
established.

Reference:
https://github.com/advisories/GHSA-w5hq-g745-h8pq

## 5. Dependency Relationships

The following dependency relationships were identified during the review:

```text
exceljs@4.4.0
├── archiver@5.3.2
│   ├── archiver-utils@2.1.0
│   │   └── glob@7.2.3
│   └── zip-stream@4.1.1
│       └── archiver-utils@3.0.4
│           └── glob@7.2.3
├── unzipper@0.10.14
│   └── fstream@1.0.12
│       └── rimraf@2.7.1
│           └── glob@7.2.3
└── uuid@8.3.2
```

The seven reported findings include vulnerabilities propagated through
dependency relationships. They do not represent seven independently
verified security flaws.

## 6. Assessment Procedure

The following commands were executed:

```bash
npm audit
npm audit fix --dry-run
npm ls exceljs glob uuid archiver rimraf
```

| Assessment Activity | Result |
|---|---|
| Dependency vulnerability scan | Completed |
| Installed dependency inspection | Completed |
| Non-breaking remediation assessment | Completed |
| Vulnerability remediation | Deferred |
| Exploitability verification | Not performed |

## 7. Remediation Assessment

The non-breaking remediation dry run did not resolve the reported
vulnerabilities.

The npm audit report proposed the following command:

```bash
npm audit fix --force
```

However, the proposed remediation would downgrade ExcelJS from
version 4.4.0 to version 3.4.0.

This introduces potential compatibility risks to the existing
workbook generation utilities.

Forced remediation was not the selected risk treatment. A subsequent committed snapshot nevertheless contained ExcelJS 3.4.0; the cause of that change was not established. ExcelJS 4.4.0 was restored and pinned on 07 December 2026. The subsequent npm audit still reported seven moderate findings, and Playwright discovery listed 65 test instances. No new live tests or workbook generation were performed during this restoration.

Untested dependency overrides were also avoided to prevent
unexpected compatibility issues.

## 8. Risk Treatment

The following risk treatment measures have been selected:

- Retain the existing dependency configuration.
- Preserve package-lock.json for reproducible dependency installation.
- Avoid forced dependency changes without compatibility testing.
- Process trusted local test artifacts only.
- Exclude node_modules from version control.
- Keep credentials outside committed source files.
- Review dependency advisories before future releases.
- Reassess the findings when compatible security updates become
  available.

These measures reduce certain exposure scenarios but do not
eliminate the reported vulnerabilities.

## 9. Remediation Acceptance Criteria

A future dependency update should satisfy the following criteria:

- Relevant dependency vulnerabilities are resolved.
- Workbook generation completes successfully.
- Existing worksheet structures remain intact.
- Test case identifiers and statuses remain unchanged.
- Defect references remain consistent.
- Excel formulas and formatting remain functional.
- Playwright test discovery continues to work.
- No new dependency compatibility issues are introduced.

## 10. Scope and Limitations

This assessment applies to the development and testing dependencies
used by the QA portfolio project.

The reported findings are not confirmed vulnerabilities in the
Thaura AI application itself.

No dependency exploitation testing was performed.

The npm audit results represent a point-in-time assessment and may
change as new advisories or package updates become available.

## 11. Final Assessment

| Assessment Area | Status |
|---|---|
| Dependency Inventory | Completed |
| Vulnerability Identification | Completed |
| Remediation Assessment | Completed |
| Compatibility Risk Review | Completed |
| Vulnerability Resolution | Deferred |
| Remaining Moderate Findings | 7 |

The dependency security review is complete. However, the identified
moderate-severity vulnerabilities remain unresolved.

The existing dependency configuration has been retained to preserve
project compatibility until a suitable remediation can be validated.

This report documents the outstanding dependency risks and does not
claim that the project is vulnerability-free.
