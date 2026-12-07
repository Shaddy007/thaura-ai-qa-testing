# Risk Assessment

## 1. Document Control

| Field | Details |
|---|---|
| Project Name | Thaura AI â€” Software Quality Assurance Testing |
| Application Under Test | Thaura AI |
| Application URL | https://thaura.ai |
| Project Type | SQA Portfolio Project |
| Document ID | RA-001 |
| Document Version | 1.0 |
| Prepared By | SQA Engineer |
| Documentation Date | 2026-12-07 |

## 2. Introduction

This document identifies and evaluates potential risks associated
with the functional and non-functional quality of Thaura AI.

The assessment considers application functionality, authentication,
session management, usage restrictions, file processing, AI memory,
privacy, developer APIs, website performance, browser compatibility,
and security configuration.

Risk assessment supports testing prioritization, evaluation of
potential business and user impact, identification of quality
concerns, and establishment of appropriate mitigation strategies.

## 3. Risk Assessment Objectives

- Identify potential product and testing risks.
- Evaluate the likelihood and impact of identified risks.
- Prioritize testing according to risk exposure.
- Identify risks associated with reported defects.
- Establish appropriate mitigation strategies.
- Evaluate limitations affecting testing confidence.
- Support requirements traceability and quality reporting.
- Communicate unresolved risks.

## 4. Risk Categories

| Category | Description |
|---|---|
| Functional | Failure or inconsistency in application functionality |
| Security | Weaknesses in authentication, session handling, or security configuration |
| Privacy | Unintended persistence, retrieval, or exposure of user information |
| API | Incorrect request handling, response behavior, or service contracts |
| Performance | Slow responses, degraded loading performance, or service instability |
| Compatibility | Inconsistent behavior across browsers or device profiles |
| Usability | Confusing validation, navigation, or application interaction |
| Business | Incorrect pricing, billing, or usage restrictions |
| Technical | Infrastructure, routing, or configuration-related issues |
| Project | Limitations affecting test coverage, execution confidence, or reporting |

## 5. Risk Evaluation Methodology

Each identified risk is evaluated using two dimensions:

- Likelihood: The estimated possibility of the risk occurring.
- Impact: The potential consequence if the risk occurs.

Risk Score = Likelihood Ã— Impact

Likelihood and impact ratings represent qualitative engineering
judgments rather than statistically measured occurrence probabilities.

### 5.1 Likelihood Scale

| Score | Level | Description |
|---|---|---|
| 1 | Rare | Unlikely to occur under expected operating conditions |
| 2 | Unlikely | May occur under limited or unusual conditions |
| 3 | Possible | Could occur under certain usage conditions |
| 4 | Likely | Reasonably expected under relevant conditions |
| 5 | Almost Certain | Expected to occur frequently under relevant conditions |

### 5.2 Impact Scale

| Score | Level | Description |
|---|---|---|
| 1 | Negligible | Minimal impact with no meaningful functional disruption |
| 2 | Minor | Limited usability or supporting functionality impact |
| 3 | Moderate | Noticeable functional or user experience degradation |
| 4 | Major | Significant disruption to important functionality or business operations |
| 5 | Severe | Potential data exposure, major service failure, or critical security impact |

### 5.3 Risk Classification

| Risk Score | Risk Level | Recommended Action |
|---|---|---|
| 1â€“4 | Low | Monitor and address when appropriate |
| 5â€“9 | Medium | Include in planned testing and review |
| 10â€“16 | High | Prioritize testing and mitigation |
| 17â€“25 | Critical | Require immediate attention and explicit risk review |

## 6. Risk Assessment Matrix

| Impact / Likelihood | 1 - Rare | 2 - Unlikely | 3 - Possible | 4 - Likely | 5 - Almost Certain |
|---|---|---|---|---|---|
| 5 - Severe | 5 - Medium | 10 - High | 15 - High | 20 - Critical | 25 - Critical |
| 4 - Major | 4 - Low | 8 - Medium | 12 - High | 16 - High | 20 - Critical |
| 3 - Moderate | 3 - Low | 6 - Medium | 9 - Medium | 12 - High | 15 - High |
| 2 - Minor | 2 - Low | 4 - Low | 6 - Medium | 8 - Medium | 10 - High |
| 1 - Negligible | 1 - Low | 2 - Low | 3 - Low | 4 - Low | 5 - Medium |

## 7. Risk Register

### 7.1 Primary Risks

| Risk ID | Risk Area | Risk Description | Category | Likelihood | Impact | Score | Risk Level |
|---|---|---|---|---:|---:|---:|---|
| RSK-001 | Authentication and Session | Incorrect authentication or session handling may prevent legitimate access or allow unintended session persistence | Security | 3 | 5 | 15 | High |
| RSK-002 | Quota Enforcement | Incorrect quota limits or reset windows may restrict legitimate application usage | Business | 4 | 4 | 16 | High |
| RSK-003 | File Processing | Incorrect or incomplete content extraction may produce misleading AI responses | Functional | 3 | 4 | 12 | High |
| RSK-004 | Memory Retrieval | Incomplete memory retrieval may cause inconsistent or inaccurate conversational context | Functional | 4 | 3 | 12 | High |
| RSK-005 | Privacy Isolation | Incorrect Incognito isolation may result in unintended information persistence or retrieval | Privacy | 2 | 5 | 10 | High |
| RSK-006 | API Contract | Incorrect authentication, parameter validation, or response behavior may cause integration failure | API | 3 | 4 | 12 | High |
| RSK-007 | Browser Compatibility | Application behavior may differ across browser engines | Compatibility | 3 | 3 | 9 | Medium |
| RSK-008 | Website Performance | Slow website loading may negatively affect usability, particularly on mobile devices | Performance | 4 | 3 | 12 | High |
| RSK-009 | Security Configuration | Weak security configuration may increase exposure to security threats | Security | 3 | 4 | 12 | High |
| RSK-010 | Evidence Availability | Incomplete execution evidence may reduce confidence in assessment conclusions | Project | 4 | 4 | 16 | High |

### 7.2 Additional Product Risks

| Risk ID | Risk Area | Risk Description | Category | Likelihood | Impact | Score | Risk Level |
|---|---|---|---|---:|---:|---:|---|
| RSK-011 | Registration Validation | Delayed email validation may interrupt registration and confuse users | Usability | 4 | 3 | 12 | High |
| RSK-012 | Public Navigation | Broken links or unavailable pages may prevent access to important information | Functional | 2 | 3 | 6 | Medium |
| RSK-013 | Contact Form | Incorrect form validation may prevent legitimate inquiries or accept invalid input | Functional | 3 | 3 | 9 | Medium |
| RSK-014 | Pricing Consistency | Incorrect pricing or discount calculations may mislead potential subscribers | Business | 2 | 4 | 8 | Medium |
| RSK-015 | SEO Metadata | Missing or inconsistent metadata may affect search visibility and social previews | Technical | 2 | 2 | 4 | Low |
| RSK-016 | Concurrent Traffic | Increased traffic may cause slower responses or reduced service availability | Performance | 3 | 4 | 12 | High |
| RSK-017 | Asset Optimization | Inefficient media assets may increase page weight and loading time | Performance | 3 | 2 | 6 | Medium |
| RSK-018 | Input Handling | Unexpected or malformed input may cause application errors or unsafe rendering | Security | 3 | 4 | 12 | High |
| RSK-019 | Gateway and Routing | Unexpected route responses may create confusing navigation or error experiences | Usability | 3 | 2 | 6 | Medium |
| RSK-020 | Infrastructure Information | Exposed server version information may assist infrastructure fingerprinting | Security | 4 | 2 | 8 | Medium |
| RSK-021 | Cross-Session Logout | Independent browser sessions may remain authenticated after logout from another session | Security | 3 | 3 | 9 | Medium |
| RSK-022 | API Billing and Rate Limits | Incorrect billing restrictions or rate-limit behavior may affect integration reliability | Business | 3 | 4 | 12 | High |
| RSK-023 | Accessibility | Unidentified accessibility barriers may prevent effective use by some users | Usability | 3 | 3 | 9 | Medium |

### 7.3 Project and Testing Risks

| Risk ID | Risk Area | Risk Description | Category | Likelihood | Impact | Score | Risk Level |
|---|---|---|---|---:|---:|---:|---|
| RSK-024 | Environment Configuration | Missing application and browser version information may affect reproducibility | Project | 4 | 3 | 12 | High |
| RSK-025 | Automation Evidence | Incomplete automation execution reports may result in unsupported coverage claims | Project | 4 | 4 | 16 | High |
| RSK-026 | Performance Evidence | Missing raw performance results and inconsistent sample counts may reduce measurement confidence | Project | 4 | 4 | 16 | High |
| RSK-027 | Credential Management | Exposed API credentials may result in unauthorized usage or financial loss | Security | 4 | 5 | 20 | Critical |
| RSK-028 | AI Response Variability | Non-deterministic responses may affect test consistency and result interpretation | Functional | 4 | 3 | 12 | High |
| RSK-029 | Application Changes | Application updates may affect the relevance of recorded findings | Project | 4 | 3 | 12 | High |
| RSK-030 | Testing Authorization | Unconfirmed authorization may prevent additional live test execution | Project | 4 | 4 | 16 | High |
| RSK-031 | Evidence Confidentiality | Publicly shared test evidence may contain personal or sensitive information | Security | 3 | 5 | 15 | High |
| RSK-032 | Requirement Availability | Incomplete authoritative requirements may affect expected-result validation | Project | 4 | 4 | 16 | High |

## 8. Risk Mitigation Strategy

### 8.1 Product Risk Mitigation

| Risk ID | Mitigation Strategy |
|---|---|
| RSK-001 | Assess authentication, logout, cookie attributes, and session behavior |
| RSK-002 | Compare observed message allowance and reset behavior against documented restrictions |
| RSK-003 | Compare extracted information against known file content and assess invalid file handling |
| RSK-004 | Evaluate cross-chat recall using controlled information and multiple remembered facts |
| RSK-005 | Assess observable Incognito isolation without assuming backend data deletion |
| RSK-006 | Maintain request validation, authentication checks, and API response assertions |
| RSK-007 | Maintain browser-specific test coverage and execution records |
| RSK-008 | Review desktop and mobile performance measurements and identify optimization opportunities |
| RSK-009 | Assess HTTPS enforcement, security headers, cookie attributes, and related baseline controls |
| RSK-011 | Validate malformed email handling at the appropriate registration step |
| RSK-012 | Maintain a public route inventory and review navigation results |
| RSK-013 | Assess required fields, invalid email formats, long inputs, and controlled error handling |
| RSK-014 | Compare displayed pricing, billing intervals, and discount calculations |
| RSK-015 | Assess titles, descriptions, canonical URLs, and social metadata |
| RSK-016 | Review concurrency measurements and establish authorized performance boundaries |
| RSK-017 | Evaluate asset size, format, compression, and compatibility before recommending optimization |
| RSK-018 | Assess controlled input handling and application stability |
| RSK-019 | Review expected route behavior and appropriate unauthenticated responses |
| RSK-020 | Recommend reviewing unnecessary infrastructure version disclosure |
| RSK-021 | Confirm intended session invalidation requirements before classifying the behavior as a defect |
| RSK-022 | Review documented billing gates, authentication requirements, and rate-limit behavior |
| RSK-023 | Review Lighthouse observations and identify areas requiring additional accessibility assessment |

### 8.2 Project Risk Mitigation

| Risk ID | Mitigation Strategy |
|---|---|
| RSK-010 | Maintain accurate execution records and supporting evidence references |
| RSK-024 | Record environment configurations and identify unavailable version information |
| RSK-025 | Distinguish implemented automation scenarios from verified execution results |
| RSK-026 | Preserve recorded measurements and investigate configuration discrepancies |
| RSK-027 | Revoke or rotate exposed credentials, remove hardcoded secrets, and use environment variables |
| RSK-028 | Use controlled test inputs, reference content, and meaningful evaluation criteria |
| RSK-029 | Maintain assessment dates and review the impact of application changes |
| RSK-030 | Disable additional live execution until authorization is established |
| RSK-031 | Review screenshots, logs, and reports for sensitive information |
| RSK-032 | Separate documented requirements from derived expectations and assumptions |

## 9. Defect-to-Risk Mapping

| Defect ID | Reported Finding | Related Risk IDs | Severity |
|---|---|---|---|
| D-001 | Free-tier quota reset window mismatch | RSK-002 | Medium |
| D-002 | Delayed email validation during registration | RSK-011 | Medium |
| D-003 | Incomplete cross-chat memory retrieval | RSK-004 | Medium |
| D-004 | Raw unauthorized response on the API route | RSK-019 | Low |
| D-005 | Server version information exposed in response headers | RSK-009, RSK-020 | Low |
| D-006 | Degraded mobile website performance | RSK-008 | Medium |
| D-007 | Social share image optimization concern | RSK-017 | Trivial |
| INFO-001 | Logout behavior across independent browser sessions | RSK-001, RSK-021 | Informational |

Risk level evaluates potential exposure and consequences,
while defect severity describes the impact of a reported issue.

A high-risk area does not automatically establish
the presence of a high-severity defect.

## 10. Risk Distribution

| Risk Level | Number of Risks |
|---|---:|
| Critical | 1 |
| High | 21 |
| Medium | 9 |
| Low | 1 |
| Total | 32 |

The distribution represents identified risk areas rather than
confirmed application defects.

The critical risk concerns project credential management,
not a confirmed critical vulnerability in Thaura AI.

## 11. Risk-Based Testing Priorities

| Testing Priority | Risk Areas |
|---|---|
| P0 - Critical | Credential management and sensitive evidence protection |
| P1 - High | Authentication, quota enforcement, file processing, memory, privacy, API contracts, security controls, and mobile performance |
| P2 - Medium | Browser compatibility, contact form validation, pricing consistency, routing, and accessibility |
| P3 - Low | Lower-impact metadata and presentation-related checks |

Testing priorities consider risk exposure, business importance,
application functionality, and available assessment coverage.

Individual test case priorities are maintained in the
corresponding test catalogues.

## 12. Residual Risks

The following risks remain after considering available
testing coverage and recorded findings.

| Residual Risk ID | Related Risk | Residual Concern |
|---|---|---|
| RES-001 | RSK-002 | Current quota reset behavior remains unverified |
| RES-002 | RSK-004 | Consistency of multi-fact memory retrieval remains unverified |
| RES-003 | RSK-005 | Physical backend data persistence and deletion cannot be established |
| RES-004 | RSK-008 | Mobile performance improvement has not been verified |
| RES-005 | RSK-009 | Baseline security checks do not establish comprehensive security coverage |
| RES-006 | RSK-016 | Capacity assessment is limited to the recorded concurrency conditions |
| RES-007 | RSK-020 | Current infrastructure information disclosure remains unverified |
| RES-008 | RSK-021 | Intended cross-session logout requirements remain unconfirmed |
| RES-009 | RSK-023 | Comprehensive accessibility compliance has not been assessed |
| RES-010 | RSK-025 | Complete automation execution evidence remains unavailable |
| RES-011 | RSK-026 | Performance sample counts remain unreconciled |
| RES-012 | RSK-027 | Credential revocation or rotation requires confirmation |
| RES-013 | RSK-030 | Authorization for additional live testing remains unconfirmed |
| RES-014 | RSK-032 | Some expected behaviors require authoritative requirement confirmation |

Mitigation effectiveness must be supported by
corresponding verification evidence.

## 13. Risk Monitoring and Review

Risk assessment should be reviewed when:

- Application requirements change.
- New functionality is introduced.
- Existing defects are resolved or reopened.
- Additional execution evidence becomes available.
- Security or privacy concerns are identified.
- API contracts or usage restrictions change.
- Application performance changes significantly.
- Testing scope or environment changes.
- Authorization boundaries change.

Risk ratings may be updated when evidence establishes
a meaningful change in likelihood or impact.

## 14. Risk Acceptance Criteria

A risk may be considered for acceptance when:

- The risk and potential consequences are understood.
- Relevant testing coverage is documented.
- Available mitigation options have been evaluated.
- Remaining limitations are clearly communicated.
- The acceptance decision is made by an authorized stakeholder.

Formal product risk acceptance requires stakeholder approval.

## 15. Assumptions and Constraints

- Risk ratings are qualitative engineering estimates.
- Some application requirements remain unconfirmed.
- Complete execution evidence is unavailable for certain scenarios.
- Security and accessibility coverage is limited to the defined scope.
- Performance conclusions depend on recorded test conditions.
- Mitigation recommendations do not represent completed fixes.
- Current defect reproducibility has not been established.

## 16. Conclusion

The risk assessment identifies authentication, quota enforcement,
file processing, memory retrieval, privacy isolation, API behavior,
website performance, and security configuration as important
quality areas.

Credential management and sensitive data protection require
particular attention during repository publication.

The identified risks support test prioritization, defect analysis,
requirements traceability, and evidence-based quality reporting.

## 17. References

- Project Scope
- Test Plan
- Test Environment
- Requirement Catalogue
- Functional Test Suite
- API Test Catalogue
- Defect Register
- Test Execution Records
- Performance Test Report
- Security Baseline Report
- Requirements Traceability Matrix
- Test Summary Report
