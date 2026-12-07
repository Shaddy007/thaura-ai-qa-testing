# Test Execution Report

## Assessment Summary

| Metric | Count |
|---|---:|
| Test Modules | 17 |
| Documented Test Checks | 48 |
| Passed | 42 |
| Failed | 6 |
| Logged Defect Records | 7 |
| Observations | 1 |

## Result Classification

Each documented check is classified against its expected and recorded actual result. Successful checks remain Passed even when another check in the same module fails.

The test inventory is organized from the existing assessment records. Browser repetitions, API requests and load-test samples are not counted as additional test cases.

## Findings

| ID | Category | Related Check |
|---|---|---|
| D-001 | Functional | TC-010 |
| D-002 | Functional / Usability | TC-005 |
| D-003 | Functional | TC-019 |
| INFO-001 | Observation | - |
| D-004 | Routing / Usability | TC-048 |
| D-005 | Security Hardening | TC-045 |
| D-006 | Performance | TC-040 |
| D-007 | Optimization Recommendation | - |

The routing, server-version and performance failures are assessed against the recorded assessment criteria, not independently verified product acceptance requirements.

The PNG image finding is an optimization recommendation. Cross-session logout is an observation.

## Supporting Records

- [Test Suite](../03-test-design/Functional-Test-Suite.xlsx)
- [Test Data Matrix](../03-test-design/Test-Data-Matrix.xlsx)
- [Defect Register](../05-defect-management/Defect-Register.xlsx)
- [Evidence](../../evidence/defects/)

## Evidence Limitations

The quota evidence establishes a displayed countdown mismatch, not a timed reset measurement. Memory and Incognito results reflect observable client-side behavior. Current defect reproduction and resolution have not been assessed.
