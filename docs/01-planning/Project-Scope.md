# Project Scope

## 1. Document Control

| Field | Details |
|---|---|
| Project Name | Thaura AI — Software Quality Assurance Testing |
| Application Under Test | Thaura AI |
| Application URL | https://thaura.ai |
| Project Type | SQA Portfolio Project |
| Document ID | PS-001 |
| Document Version | 1.0 |
| Prepared By | SQA Engineer |
| Documentation Date | 2026-12-07 |

## 2. Project Overview

This project evaluates the functional and non-functional quality of
Thaura AI, an AI-powered conversational platform supporting
authentication, conversational interaction, file processing,
persistent memory, privacy controls, subscription management,
and developer API access.

The assessment covers both the core application and its public
website, with particular attention to functionality, reliability,
usability, compatibility, performance, API behavior, and security
configuration.

The project combines manual testing, automated testing, API testing,
performance analysis, defect management, and requirements
traceability to provide a structured assessment of application quality.

## 3. Project Objectives

- Evaluate critical user-facing functionality.
- Assess authentication and session management behavior.
- Verify usage limits and quota enforcement.
- Assess file processing accuracy and error handling.
- Evaluate memory persistence and Incognito isolation.
- Validate developer API contracts and error responses.
- Assess negative and boundary conditions.
- Evaluate public website functionality and navigation.
- Verify subscription pricing calculations and consistency.
- Assess cross-browser compatibility.
- Evaluate SEO metadata and website configuration.
- Analyze website performance and responsiveness.
- Assess baseline security controls.
- Identify and document defects and quality risks.
- Establish traceability between requirements, tests, defects,
  and execution evidence.

## 4. Application Components

| Component | Description |
|---|---|
| Public Website | Product information, navigation, pricing, FAQ, and contact pages |
| Authentication | Account registration, login, and logout |
| Session Management | Authentication persistence and session isolation |
| AI Chat | Conversational interaction with the AI assistant |
| Usage Management | Free-tier message allowance and quota reset behavior |
| File Processing | PDF, spreadsheet, and image processing |
| Memory | Persistence and retrieval of remembered information |
| Incognito Mode | Privacy-oriented conversation isolation |
| Developer API | Programmatic interaction with the AI service |
| Website Infrastructure | HTTP routing, transport security, and response headers |

## 5. In-Scope Testing

### 5.1 Core Application and API Testing

| Scope ID | Module | Coverage |
|---|---|---|
| SCP-001 | Authentication and Session | Account creation, login, logout, cookie attributes, and session behavior |
| SCP-002 | Free-Tier Quota Enforcement | Message allowance, quota enforcement and reset-window behavior |
| SCP-003 | Quota Window Verification | Consistency between documented and observed reset windows |
| SCP-004 | File Upload Pipeline | Content extraction, supported files, and invalid file handling |
| SCP-005 | Memory and Incognito Isolation | Cross-chat recall, memory persistence, and observable privacy behavior |
| SCP-006 | Developer API Contract | Authentication, billing restrictions, parameters, responses, and errors |
| SCP-007 | Negative and Boundary Testing | Invalid inputs, boundary conditions, and application stability |

### 5.2 Public Website Quality Testing

| Scope ID | Module | Coverage |
|---|---|---|
| SCP-008 | Functional Integrity | Public route availability and navigation |
| SCP-009 | Contact Form | Required fields, email validation, and unusual input handling |
| SCP-010 | Pricing Consistency | Billing frequency, discount calculations, and cross-page consistency |
| SCP-011 | SEO and Metadata | Titles, descriptions, canonical URLs, and social metadata |
| SCP-012 | Lighthouse Performance | Desktop and mobile performance observations |
| SCP-013 | Load and Concurrency | JMeter response time, throughput, and error rate |
| SCP-014 | Asset Optimization | Image formats and console or network observations |
| SCP-015 | Security Headers and Transport | HTTPS enforcement, redirects, and security headers |
| SCP-016 | Input Handling and Data Exposure | Input behavior and observable client-side data exposure |
| SCP-017 | Gateway and Routing | Unauthenticated route behavior and error handling |

## 6. Public Website Coverage

| Route ID | Route | Page |
|---|---|---|
| URL-001 | / | Homepage |
| URL-002 | /story | Story |
| URL-003 | /constitution | Constitution |
| URL-004 | /pricing | Pricing |
| URL-005 | /faq | Frequently Asked Questions |
| URL-006 | /contact | Contact |
| URL-007 | /download | Download |
| URL-008 | /api-platform | Developer API Platform |
| URL-009 | /careers | Careers |

The /api route is additionally covered under gateway
and unauthenticated-access observations.

Route coverage reflects the application during the assessment period.

## 7. API Testing Scope

The developer API assessment covers:

- Valid, missing, and invalid authentication.
- Required request parameters.
- Invalid parameter values and data types.
- Token-related parameter boundaries.
- Parameter precedence.
- Billing and account restrictions.
- HTTP response status codes.
- Response and error structures.
- Streaming responses.
- Token usage.
- Rate-limit behavior.

Individual API outcomes are subject to the availability
of corresponding execution evidence.

## 8. Testing Types

| Testing Type | Coverage |
|---|---|
| Functional Testing | Core application and public website |
| Manual Testing | User-facing workflows and exploratory observations |
| UI Automation | Authentication, contact form, pricing, and navigation |
| API Testing | Developer API behavior and contract validation |
| Negative Testing | Invalid and unsupported input conditions |
| Boundary Value Testing | Quotas, input lengths, and API parameters |
| Cross-Browser Testing | Chromium, Firefox, and WebKit |
| Performance Testing | JMeter and Lighthouse |
| SEO Testing | Website metadata and page availability |
| Security Baseline Testing | Transport security, headers, sessions, and input handling |
| AI Behavior Assessment | File understanding and memory recall |
| Accessibility Assessment | Limited Lighthouse-based observations |

## 9. Out of Scope

- Backend database validation.
- Internal application source code security review.
- Comprehensive penetration testing.
- Authentication or access-control bypass.
- Real financial transaction execution.
- Native mobile application testing.
- Comprehensive WCAG compliance certification.
- Comprehensive AI model benchmarking.
- Physical server-side data deletion verification.
- Additional production load or stress testing.
- Verification of subsequent application fixes.
- Additional live test execution.

## 10. Testing Tools

| Tool | Purpose |
|---|---|
| Playwright | UI, API, and cross-browser automation |
| JavaScript | Automation script implementation |
| Postman | API exploration and validation |
| Chrome DevTools | Browser, network, and session inspection |
| Apache JMeter | Load and response time measurements |
| Lighthouse | Website quality and performance audits |
| Git | Version control |
| GitHub | Repository management and publication |
| Visual Studio Code | Framework and documentation maintenance |

## 11. Assessment Baseline

| Metric | Count |
|---|---:|
| Assessment Modules | 17 |
| Core Application and API Modules | 7 |
| Public Website Modules | 10 |
| Automated Test Scenarios | 31 |
| Automation Script Files | 8 |
| Reported Defects | 7 |
| Informational Observations | 1 |
| Available Automation Execution Records | 6 |

Assessment modules and automated test scenarios represent
different levels of testing coverage.

The available automation execution records cover two unique
security-related scenarios across three browser projects.

## 12. Project Deliverables

| Category | Deliverables |
|---|---|
| Planning | Project Scope, Test Plan, Risk Assessment, Test Environment |
| Requirements | Requirement Catalogue |
| Test Design | Functional Test Suite, Test Data Matrix |
| Execution | Test Execution Records, Evidence Index |
| Defect Management | Defect Register, Individual Defect Reports |
| API Testing | API Test Catalogue, API Test Report |
| Automation | Playwright Framework, Automation Test Catalogue, Automation Test Report |
| Performance | JMeter Test Plan, Performance Test Report |
| Website Quality | Lighthouse, SEO, and Security Baseline Reports |
| Traceability | Requirements Traceability Matrix |
| Reporting | Test Summary Report, Test Closure Report |
| Repository | README, Configuration, and Repository Documentation |

## 13. Assumptions and Constraints

- Test results represent the application during the assessment period.
- Application functionality may change over time.
- The application version and some environment details were not recorded.
- Complete execution artifacts are not available for every scenario.
- AI responses may vary between identical requests.
- Performance measurements apply only to their recorded conditions.
- Security and accessibility coverage is limited to the specified scope.
- Current defect reproducibility has not been established.
- Additional live execution requires appropriate authorization.

## 14. Completion Criteria

The project is considered complete when:

- All in-scope assessment modules are documented.
- Functional and automated test coverage is organized.
- Available execution results are accurately represented.
- Defects are classified and linked to relevant tests.
- Requirements traceability is established.
- Evidence references are consistent.
- Known limitations are documented.
- Automation source code is securely maintained.
- Sensitive information is excluded from the repository.
- Final documentation and repository quality reviews are completed.

Project completion represents assessment and documentation readiness,
not production release approval.

## 15. References

- Test Plan
- Risk Assessment
- Test Environment
- Requirement Catalogue
- Functional Test Suite
- API Test Catalogue
- Test Execution Records
- Defect Register
- Requirements Traceability Matrix
- Test Summary Report
