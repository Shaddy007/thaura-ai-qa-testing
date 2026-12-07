# Test Summary Report — Thaura AI

## Assessment overview

Independent QA portfolio covering core application workflows, public website quality, developer API behavior and non-functional assessments. Application: https://thaura.ai/.

## Recorded results

| Metric | Count |
| --- | --- |
| Test modules | 17 |
| Documented test checks | 48 |
| Passed | 42 |
| Failed | 6 |
| Logged defect records | 7 |
| Observations | 1 |

The 48 checks are organized from the assessment records, not independently numbered raw execution events. The 17 modules represent coverage areas. API checks are included in the 48; automation instances and load samples are separate measures and are not added to this total.

## Module-wise results

| Scope ID | Test module | Checks | Passed | Failed |
| --- | --- | --- | --- | --- |
| SCP-001 | Authentication & Session | 5 | 4 | 1 |
| SCP-002 | Free-Tier Quota Enforcement | 4 | 4 | 0 |
| SCP-003 | Quota Window Verification | 1 | 0 | 1 |
| SCP-004 | File Upload Pipeline | 7 | 7 | 0 |
| SCP-005 | Memory & Incognito Isolation | 3 | 2 | 1 |
| SCP-006 | Developer API Contract (/v1/chat/completions) | 7 | 7 | 0 |
| SCP-007 | Automated Negative & Boundary Testing | 4 | 4 | 0 |
| SCP-008 | Functional Integrity & Link Crawl | 1 | 1 | 0 |
| SCP-009 | Contact Form Validation | 3 | 3 | 0 |
| SCP-010 | Pricing Math & Cross-Page Data Consistency | 3 | 3 | 0 |
| SCP-011 | Meta Tags, Canonicals & OG/Twitter Cards | 1 | 1 | 0 |
| SCP-012 | Performance & Core Web Vitals (Lighthouse) | 1 | 0 | 1 |
| SCP-013 | Load & Concurrency Benchmark (JMeter) | 1 | 1 | 0 |
| SCP-014 | Image/Video Optimization & Console/Network Health | 1 | 1 | 0 |
| SCP-015 | Security Headers & Transport | 3 | 2 | 1 |
| SCP-016 | Input Handling & Sensitive-Data Exposure | 2 | 2 | 0 |
| SCP-017 | Gateway / Routing Edge Cases | 1 | 0 | 1 |
|  | Total | 48 | 42 | 6 |

## Reported findings

| Finding | Category | Related check | Recorded status |
| --- | --- | --- | --- |
| D-001 | Functional | TC-010 | Open |
| D-002 | Functional / Usability | TC-005 | Open |
| D-003 | Functional | TC-019 | Open |
| INFO-001 | Observation | — | Observation |
| D-004 | Routing / Usability | TC-048 | Open |
| D-005 | Security Hardening | TC-045 | Open |
| D-006 | Performance | TC-040 | Open |
| D-007 | Optimization Recommendation | — | Open |

Six documented checks did not meet their assessment criteria. Seven original defect records are retained, including one optimization recommendation. The observation is separate.

## API and automation

Seven API checks are reported as passed. Fourteen API scenarios are implemented; their individual execution results are not all available.

The refactored Playwright suite implements 31 scenarios (17 UI and 14 API). Local discovery listed 65 instances in eight spec files across Chromium, Firefox, WebKit and the API project. The available original execution report records six successful security test instances (two scenarios across three browsers), not execution of the refactored suite.

## Performance and web quality

| Metric | Recorded value |
| --- | --- |
| JMeter threads | 20 |
| Ramp-up | 10 s |
| Reported samples | 600 |
| Error rate | 0.00% |
| Average response | 278 ms |
| Throughput | 9.6/s |
| Lighthouse desktop performance | 64/100 |
| Lighthouse mobile performance | 45/100 |

## Interpretation and limitations

The original results describe the recorded test conditions, not current product behavior or a release approval. The quota evidence establishes a displayed countdown mismatch, not elapsed reset duration. Incomplete memory recall is not proof of data loss. A raw 401 and server version disclosure are assessment findings, not proof of exploitable defects. D-007 is an optimization recommendation; INFO-001 is an observation. The JMeter report records 600 samples while the saved plan configures 300 sampler invocations; the raw JTL is unavailable. Raw Lighthouse exports are unavailable. RTM links are proposed mappings and require review against the exact requirement wording.

## Supporting records

- [Execution report](../04-test-execution/Test-Execution-Report.md)
- [Test suite](../03-test-design/Functional-Test-Suite.xlsx)
- [Defect register](../05-defect-management/Defect-Register.xlsx)
- [Traceability matrix](../06-traceability/Requirement-Traceability-Matrix.xlsx)
- [API report](../../api-testing/documentation/API-Test-Report.md)
- [Automation report](Automation-Test-Report.md)
- [Performance report](Performance-Test-Report.md)
- [Lighthouse report](Lighthouse-Test-Report.md)
- [SEO report](SEO-Test-Report.md)
- [Security baseline report](Security-Baseline-Report.md)
