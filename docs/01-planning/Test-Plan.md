# Test Plan — Thaura AI

## 1. Document Information

| Field | Details |
|---|---|
| Project Name | Thaura AI Quality Assurance |
| Application | Thaura AI |
| Application URL | https://thaura.ai/ |
| Application Type | AI-powered conversational web application |
| Project Type | Independent Software Quality Assurance Project |
| Document | Test Plan |
| Prepared By | SQA Engineer |
| Testing Approach | Manual, Automation, API and Non-Functional Testing |

## 2. Introduction

This test plan defines the testing scope, objectives, approach,
environment, assessment criteria, deliverables and risk management
activities for the Thaura AI quality assurance project.

The assessment covers core application functionality, account
management, message quota enforcement, file processing, memory
behavior, developer APIs, public website functionality, browser
compatibility, performance and security-related behavior.

The project documentation organizes the available assessment
records into a structured and traceable quality assurance portfolio.

## 3. Test Objectives

The primary objectives are to:

- Verify core application functionality.
- Evaluate account registration and authentication workflows.
- Assess session management and logout behavior.
- Verify Free-tier message quota enforcement.
- Evaluate file upload and content extraction behavior.
- Assess memory retrieval and Incognito isolation.
- Validate developer API authentication and request handling.
- Evaluate negative and boundary input conditions.
- Verify public website availability and navigation.
- Validate contact form and subscription pricing behavior.
- Assess SEO metadata and website performance.
- Evaluate application behavior under recorded concurrent load.
- Inspect security headers and transport configuration.
- Identify and document defects with supporting evidence.
- Maintain traceability between requirements, test checks and findings.

## 4. References

| Document | Purpose |
|---|---|
| [Project Scope](Project-Scope.md) | Defines assessment coverage |
| [Risk Assessment](Risk-Assessment.md) | Identifies project and product risks |
| [Test Environment](Test-Environment.md) | Documents testing tools and environment |
| [Requirement Catalogue](../02-requirements/Requirement-Catalogue.md) | Defines requirements and acceptance criteria |
| [Functional Test Suite](../03-test-design/Functional-Test-Suite.xlsx) | Documents test checks and recorded results |
| [Test Data Matrix](../03-test-design/Test-Data-Matrix.xlsx) | Documents test inputs and configurations |
| [Test Execution Report](../04-test-execution/Test-Execution-Report.md) | Summarizes execution results |
| [Defect Register](../05-defect-management/Defect-Register.xlsx) | Documents reported defects and observations |

## 5. Test Scope

### 5.1 In-Scope Features

| Scope ID | Test Module | Coverage |
|---|---|---|
| SCP-001 | Authentication and Session | Registration, login, email validation, session cookies and logout |
| SCP-002 | Free-Tier Quota Enforcement | Allowed messages, quota exhaustion and enforcement |
| SCP-003 | Quota Window Verification | Displayed quota reset countdown |
| SCP-004 | File Upload Pipeline | Supported files, content extraction and invalid file handling |
| SCP-005 | Memory and Incognito Isolation | Cross-chat recall and observable privacy behavior |
| SCP-006 | Developer API Contract | Authentication, billing, rate limits and token parameters |
| SCP-007 | Negative and Boundary Testing | Invalid, blank and overlong inputs |
| SCP-008 | Functional Integrity and Link Crawl | Public route availability |
| SCP-009 | Contact Form Validation | Required fields, email validation and overflow handling |
| SCP-010 | Pricing and Cross-Page Consistency | Subscription pricing and discount calculation |
| SCP-011 | SEO and Metadata | Titles, descriptions, canonical URLs and social metadata |
| SCP-012 | Lighthouse Performance | Desktop and mobile performance assessment |
| SCP-013 | Load and Concurrency | Recorded concurrent traffic behavior |
| SCP-014 | Asset and Browser Health | Media optimization, console and network behavior |
| SCP-015 | Security Headers and Transport | HTTPS and response header configuration |
| SCP-016 | Input Handling and Sensitive Exposure | Unusual inputs and client-side information exposure |
| SCP-017 | Gateway and Routing | Browser-facing protected route behavior |

### 5.2 Out-of-Scope Activities

The following activities are outside the assessment scope:

- Internal source code review of the Thaura AI application.
- Direct database validation.
- Internal infrastructure inspection.
- Comprehensive penetration testing.
- Physical verification of server-side data deletion.
- Production deployment validation.
- Real payment transactions.
- Exhaustive AI model accuracy evaluation.
- Unrestricted production stress testing.
- Verification of third-party service internals.

## 6. Testing Types

| Testing Type | Purpose |
|---|---|
| Functional Testing | Verify application behavior against expected outcomes |
| Negative Testing | Evaluate invalid inputs and unsuccessful operation handling |
| Boundary Value Testing | Assess behavior at input and usage limits |
| API Testing | Evaluate API authentication, billing and request parameters |
| Cross-Browser Testing | Assess behavior across supported browser engines |
| Performance Testing | Evaluate website performance and concurrent load behavior |
| Security Baseline Testing | Inspect transport security and response headers |
| SEO Testing | Evaluate public page metadata |
| Exploratory Testing | Investigate unexpected behavior and usability issues |

## 7. Test Strategy

### 7.1 Manual Testing

Manual testing focuses on user-facing application behavior
and functionality that requires direct interaction or
qualitative assessment.

The assessment includes:

- Account registration and login.
- Email validation.
- Message quota behavior.
- Session management.
- File uploads.
- Memory retrieval.
- Incognito behavior.
- Website navigation.
- Subscription pricing.
- Defect identification and evidence collection.

### 7.2 Automation Testing

Playwright is used as the browser and API automation tool
in the assessment source code.

Automation coverage includes:

- Authentication workflows.
- Negative input handling.
- Public route availability.
- Contact form validation.
- Pricing consistency.
- SEO metadata.
- Security response headers.
- Developer API behavior.

Implemented automation scenarios and recorded automation
execution results are maintained separately.

The existence of an automated test does not establish that
the test was successfully executed.

### 7.3 API Testing

The developer API assessment focuses on authentication,
billing restrictions, request validation, token parameters,
rate limiting and response behavior.

API endpoint:

https://thaura.ai/v1/chat/completions

| Assessment Area | Coverage |
|---|---|
| Authentication | Missing and invalid API credentials |
| Authorization Format | Malformed authorization headers |
| Billing | Insufficient account balance |
| Request Validation | Required fields and parameter validation |
| Rate Limiting | Request frequency restrictions |
| Concurrency | Concurrent request restrictions |
| Token Management | Token limits and parameter precedence |
| Response Handling | Streaming and non-streaming responses |

Recorded API results are documented separately from
implemented API scenarios without individual execution evidence.

Actual API credentials must not be included in public
documentation or committed source code.

### 7.4 Performance Testing

Performance assessment includes Lighthouse audits and
recorded JMeter load testing.

Lighthouse assessment areas include:

- Performance score.
- Largest Contentful Paint (LCP).
- First Contentful Paint (FCP).
- Total Blocking Time (TBT).
- Cumulative Layout Shift (CLS).
- Accessibility.
- Best practices.
- SEO.

JMeter assessment areas include:

- Concurrent users.
- Ramp-up configuration.
- Response time.
- Throughput.
- Error percentage.
- Sample count.

Reported measurements are retained without representing
them as current application performance guarantees.

### 7.5 Security Baseline Testing

Security baseline assessment includes:

- HTTP-to-HTTPS redirection.
- HTTP Strict Transport Security.
- Content Security Policy.
- X-Frame-Options.
- X-Content-Type-Options.
- Referrer-Policy.
- Session cookie attributes.
- Server version disclosure.
- Observable sensitive information exposure.

Security baseline findings do not constitute a comprehensive
security audit or proof of exploitability.

## 8. Test Design Techniques

| Technique | Application |
|---|---|
| Equivalence Partitioning | Valid and invalid input categories |
| Boundary Value Analysis | Quota limits, token limits and input length |
| Positive Testing | Successful user and API workflows |
| Negative Testing | Invalid credentials, unsupported files and malformed inputs |
| State Transition Testing | Authentication, logout and quota exhaustion |
| Decision Table Testing | Authentication and API billing conditions |
| Error Guessing | Unexpected inputs and edge-case behavior |

## 9. Test Environment

### 9.1 Application Environment

| Item | Details |
|---|---|
| Web Application | https://thaura.ai/ |
| Developer API | https://thaura.ai/v1/chat/completions |
| Account Type | Free-tier account |
| Browser Engines | Chromium, Firefox and WebKit |
| Testing Platform | Web application and developer API |

### 9.2 Testing Tools

| Tool | Purpose |
|---|---|
| Playwright | Browser and API automation |
| JavaScript | Automation scripting |
| Apache JMeter | Load and concurrency testing |
| Google Lighthouse | Website quality and performance assessment |
| Browser Developer Tools | Console, network and security inspection |
| Microsoft Excel | Test documentation and result management |
| Visual Studio Code | Code and documentation management |

Detailed tool versions and environment configurations
are maintained in the Test Environment document.

## 10. Test Data Management

Test data includes:

- Valid and invalid registration inputs.
- Registered Free-tier account information.
- Message quota inputs.
- Supported and unsupported file conditions.
- Memory retrieval test information.
- API request parameters.
- Contact form inputs.
- Public website routes.
- Subscription pricing values.
- Load testing configurations.

The Test Data Matrix maintains the relationship between
documented test checks and their corresponding inputs.

### 10.1 API Credential Management

| Credential Condition | Test Data |
|---|---|
| Valid API Key | `${THAURA_API_KEY}` |
| Missing API Key | Authorization header omitted |
| Invalid API Key | `invalid_test_key` |
| Malformed Authorization | Invalid authorization header format |
| Zero-Balance API Key | `${THAURA_ZERO_BALANCE_KEY}` |

Credential placeholders represent private configuration values.

Actual credentials must be stored outside public documentation
and source code.

## 11. Test Execution Approach

Test execution follows the following workflow:

1. Review the applicable requirement or assessment criterion.
2. Identify the corresponding test scenario.
3. Prepare the required test data.
4. Perform the applicable test procedure.
5. Record the observed actual result.
6. Compare the expected and actual results.
7. Assign the appropriate test status.
8. Document relevant findings.
9. Associate available supporting evidence.
10. Maintain traceability between related records.

The project uses existing assessment records as the basis
for documented execution outcomes.

No additional successful or failed execution results are
assigned without supporting records.

## 12. Test Status Definitions

| Status | Definition |
|---|---|
| Passed | Recorded actual behavior satisfies the applicable expected result |
| Failed | Recorded actual behavior does not satisfy the applicable expected result |

Test status is assigned at the individual documented
check level.

Successful checks remain Passed even when another check
within the same module fails.

Module-level source results are maintained separately
in the Functional Test Suite.

Implemented automation scenarios without an individual
execution result are excluded from the documented check totals.

## 13. Entry Criteria

The following conditions apply before conducting a test:

- Applicable testing scope is defined.
- Expected behavior is identified.
- Required test data is prepared.
- Relevant application functionality is accessible.
- Required account permissions are available.
- Testing tools are configured.
- API credentials and credits are available where required.
- Authorization is established for performance or concurrent testing.

## 14. Exit Criteria

The following conditions define assessment completion:

- In-scope test records are reviewed.
- Documented checks contain expected and actual results.
- Recorded execution statuses are consistent.
- Reported defects contain reproduction details.
- Available evidence is associated with relevant findings.
- Requirement-to-test traceability is maintained.
- Assessment limitations are documented.
- Final reports accurately represent the available results.

Completion of project documentation does not indicate
that all application defects have been resolved.

## 15. Defect Management

Identified findings are documented in the Defect Register.

Each defect record includes:

- Defect ID.
- Defect title.
- Component or affected area.
- Finding category.
- Severity.
- Priority.
- Steps to reproduce.
- Expected result.
- Actual result.
- Related test check.
- Available evidence.
- Recorded defect status.

### 15.1 Severity Classification

| Severity | Description |
|---|---|
| Critical | Prevents essential application operation or causes critical impact |
| High | Significantly affects an important application workflow |
| Medium | Affects functionality or quality without preventing overall operation |
| Low | Limited functional, usability or configuration impact |
| Trivial | Minor issue with negligible functional impact |
| Info | Informational finding or observation |

### 15.2 Priority Classification

| Priority | Description |
|---|---|
| P1 | Highest remediation priority within the assessment |
| P2 | Important issue requiring planned remediation |
| P3 | Lower-priority issue |
| P4 | Minor improvement or informational finding |

The original severity and priority values are preserved
in the Defect Register.

### 15.3 Defect Lifecycle

The general defect lifecycle is:

Open → Assigned → In Progress → Fixed → Retest → Closed

A defect may be reopened when the expected behavior
is not achieved during retesting.

These lifecycle stages define the recommended workflow.
They do not indicate that remediation or retesting has
already occurred.

### 15.4 Finding Classification

| Finding ID | Category |
|---|---|
| D-001 | Functional |
| D-002 | Functional / Usability |
| D-003 | Functional |
| D-004 | Routing / Usability |
| D-005 | Security Hardening |
| D-006 | Performance |
| D-007 | Optimization Recommendation |
| INFO-001 | Observation |

A security-hardening recommendation does not establish
the existence of an exploitable vulnerability.

An optimization recommendation does not automatically
constitute a functional defect.

## 16. Risk Management

Project and application risks are maintained in the
Risk Assessment document.

Key risk areas include:

| Risk Area | Potential Impact | Mitigation |
|---|---|---|
| Authentication | Account access or session issues | Validate registration, login and logout |
| Quota Enforcement | Incorrect usage restrictions | Assess message limits and reset behavior |
| Memory Retrieval | Incomplete information recall | Compare expected and recorded recall |
| Privacy Isolation | Unintended information persistence | Evaluate observable Incognito behavior |
| File Processing | Incorrect extraction or invalid input handling | Assess supported and negative file inputs |
| API Authentication | Unauthorized requests | Validate authentication conditions |
| API Billing | Unexpected credit restrictions | Assess billing gate behavior |
| Performance | Slow response or degraded experience | Review Lighthouse and JMeter results |
| Security Configuration | Unnecessary information exposure | Inspect relevant response headers |
| Credential Exposure | Unauthorized API usage | Protect credentials using private configuration |
| Evidence Availability | Limited result reproducibility | Retain available supporting records |

Detailed risk ratings and mitigation activities are
maintained separately in the Risk Assessment.

## 17. Assessment Summary

| Metric | Count |
|---|---:|
| Test Modules | 17 |
| Documented Test Checks | 48 |
| Passed | 42 |
| Failed | 6 |
| Logged Defect Records | 7 |
| Observations | 1 |

The documented test checks are organized from the
available assessment records.

The 17 test modules represent functional and technical
coverage areas rather than individual test case totals.

Browser repetitions, individual API requests and
performance samples are not counted as additional
test cases.

### 17.1 Module-Wise Results

| Test Module | Passed | Failed | Total Checks |
|---|---:|---:|---:|
| Authentication and Session | 4 | 1 | 5 |
| Free-Tier Quota Enforcement | 4 | 0 | 4 |
| Quota Window Verification | 0 | 1 | 1 |
| File Upload Pipeline | 7 | 0 | 7 |
| Memory and Incognito Isolation | 2 | 1 | 3 |
| Developer API Contract | 7 | 0 | 7 |
| Negative and Boundary Testing | 4 | 0 | 4 |
| Functional Integrity and Link Crawl | 1 | 0 | 1 |
| Contact Form Validation | 3 | 0 | 3 |
| Pricing and Cross-Page Consistency | 3 | 0 | 3 |
| SEO and Metadata | 1 | 0 | 1 |
| Lighthouse Performance | 0 | 1 | 1 |
| Load and Concurrency | 1 | 0 | 1 |
| Asset and Browser Health | 1 | 0 | 1 |
| Security Headers and Transport | 2 | 1 | 3 |
| Input Handling and Sensitive Exposure | 2 | 0 | 2 |
| Gateway and Routing | 0 | 1 | 1 |
| **Total** | **42** | **6** | **48** |

### 17.2 Failed Check Traceability

| Test Check ID | Finding ID | Assessment Area |
|---|---|---|
| TC-005 | D-002 | Email validation |
| TC-010 | D-001 | Quota reset countdown |
| TC-019 | D-003 | Multiple-fact memory retrieval |
| TC-040 | D-006 | Mobile performance |
| TC-045 | D-005 | Server version disclosure |
| TC-048 | D-004 | Browser-facing gateway behavior |

D-007 is retained as an optimization recommendation.
INFO-001 is retained as an observation.

Neither record contributes to the failed check count.

## 18. Test Evidence Management

Available evidence is maintained in the project evidence directory.

Evidence may include:

- Defect screenshots.
- Browser observations.
- API response records.
- Automation execution reports.
- Performance assessment results.
- Security response information.

Evidence must be associated with the relevant test
check or finding where applicable.

Sensitive credentials, authentication tokens and private
account information must not be exposed in public evidence.

## 19. Assessment Limitations

The assessment is based on the available test records
and supporting technical materials.

The following limitations apply:

- Documented checks are organized from assessment notes
  rather than separately numbered raw execution events.
- Application behavior may change after the recorded assessment.
- The displayed quota countdown does not independently
  establish the actual elapsed reset duration.
- Memory retrieval failures do not establish physical data loss.
- Incognito assessment is limited to observable behavior.
- Implemented automation scenarios are distinguished from
  recorded automation execution results.
- Reported performance metrics apply to the recorded
  test conditions.
- Assessment targets are not represented as independently
  verified contractual service-level requirements.
- Defect remediation and current reproduction status
  require separate verification.

## 20. Test Deliverables

| Deliverable | Purpose |
|---|---|
| Project Scope | Defines application and assessment coverage |
| Test Plan | Defines the overall testing approach |
| Risk Assessment | Documents risks and mitigation |
| Test Environment | Documents testing configurations |
| Requirement Catalogue | Defines assessment requirements |
| Functional Test Suite | Documents individual checks and module results |
| Test Data Matrix | Documents test inputs and API credential conditions |
| Test Execution Report | Summarizes recorded execution outcomes |
| Defect Register | Documents reported findings |
| Requirement Traceability Matrix | Maps requirements to test checks and findings |
| API Testing Assets | Documents API test implementation and results |
| Automation Testing Assets | Contains automation implementation and available reports |
| Performance Testing Assets | Contains available performance configurations and results |
| Test Summary Report | Presents overall assessment results |
| Test Closure Report | Documents assessment completion and remaining risks |

Deliverables are completed according to the project workflow.

## 21. Conclusion

This test plan establishes a structured approach to the
functional and technical quality assessment of Thaura AI.

The project maintains clear relationships between testing
scope, requirements, test checks, recorded outcomes,
reported findings and available supporting evidence.

All reported results must remain consistent with the
available assessment records.

The assessment does not represent a production release
approval or a guarantee of defect-free application behavior.