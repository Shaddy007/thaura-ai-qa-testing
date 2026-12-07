# Test Environment

## 1. Document Control

| Field | Details |
|---|---|
| Project Name | Thaura AI â€” Software Quality Assurance Testing |
| Application Under Test | Thaura AI |
| Application URL | https://thaura.ai |
| Project Type | SQA Portfolio Project |
| Document ID | TE-001 |
| Document Version | 1.0 |
| Prepared By | SQA Engineer |
| Documentation Date | 2026-12-07 |

## 2. Introduction

This document defines the application environment, testing tools,
browser configurations, automation setup, API configuration,
performance testing parameters, and environment dependencies
associated with the Thaura AI software quality assessment.

The purpose of this document is to establish consistent
configuration records, support test reproducibility, and
identify environment-related dependencies and limitations.

## 3. Application Environment

| Parameter | Details |
|---|---|
| Application Name | Thaura AI |
| Application Type | AI-powered web application |
| Environment Type | Public Production Environment |
| Website URL | https://thaura.ai |
| Communication Protocol | HTTPS |
| Application Version | Not Recorded |
| Backend Access | Not Available |
| Database Access | Not Available |
| Testing Approach | Black-box testing |
| Dedicated Test Environment | Not Established |

The assessment focuses on externally observable application
behavior, user-facing functionality, public website components,
and developer API contracts.

## 4. Environment Coverage

| Environment ID | Component | Assessment Coverage |
|---|---|---|
| ENV-001 | Public Website | Navigation, pricing, contact form, metadata, and routing |
| ENV-002 | Authentication | Registration, login, logout, and session behavior |
| ENV-003 | Authenticated Application | Quota enforcement, file processing, memory, and Incognito behavior |
| ENV-004 | Developer API | Authentication, request validation, responses, and service restrictions |
| ENV-005 | Website Performance | Lighthouse and JMeter measurements |
| ENV-006 | Browser Environment | Chromium, Firefox, and WebKit compatibility |
| ENV-007 | Security Baseline | HTTPS, response headers, cookies, and observable input handling |

## 5. Testing Tools and Technologies

| Tool | Version | Purpose |
|---|---|---|
| Playwright Test | 1.63.0 | UI, API, and cross-browser automation |
| JavaScript | Not Recorded | Automation script implementation |
| Node.js | Not Recorded | Automation runtime |
| npm | Not Recorded | Dependency management |
| Postman | Not Recorded | API exploration and validation |
| Chrome DevTools | Not Recorded | Browser, network, cookie, and console inspection |
| Apache JMeter | 5.6.3 | Performance test configuration |
| Lighthouse | Not Recorded | Website performance and quality assessment |

The Playwright version is recorded in the dependency
configuration. The JMeter version is recorded in the
performance test plan.

Exact runtime versions for individual executions are
not available in all test records.

## 6. Development Environment

### 6.1 Hardware and Operating System

| Parameter | Configuration |
|---|---|
| Operating System | Microsoft Windows 10 Pro |
| OS Version | 10.0.19045 |
| OS Architecture | 64-bit |
| Logical Processors | 12 |
| Reported Physical Memory | 7.39 GiB |
| Development Environment | Visual Studio Code |
| Terminal | Windows PowerShell 5.1 |

These specifications represent the current development
environment verified on 2026-12-07.

The machine specifications associated with the recorded
test executions were not documented.

### 6.2 Installed Development Tools

| Tool | Installed Version | Verification Status |
|---|---|---|
| Node.js | 22.22.2 | Verified |
| npm | 10.3.0 | Verified |
| Git | 2.51.0.windows.1 | Verified |
| Visual Studio Code | 1.149.0 | Verified |
| PowerShell | 5.1 | Verified |
| Microsoft OpenJDK | 21.0.13.1 LTS | Verified |
| Java Compiler | 21.0.13.1 | Verified |
| Apache JMeter | 5.6.3 | Verified with Warning |
| Grafana k6 | 2.4.0 | Verified |
| Postman | Not Recorded | Available, Version Unverified |
| Playwright | Pending Project Configuration | Pending |
| TypeScript | Pending Project Configuration | Pending |

Grafana k6 is available in the development environment
but is not included in the recorded performance test coverage.

### 6.3 Environment Variables

| Variable or Configuration | Status |
|---|---|
| JAVA_HOME | Configured |
| JMETER_HOME | Configured |
| Node.js PATH | Configured |
| npm PATH | Configured |
| Java PATH | Configured |
| JMeter PATH | Configured |
| k6 PATH | Configured |
| Git PATH | Configured |
| Visual Studio Code PATH | Configured |

Machine-specific paths and sensitive configuration values
are maintained locally.

### 6.4 Environment Observations

- Multiple npm executable locations are present.
- Microsoft OpenJDK resolves before the legacy Oracle Java reference.
- JMeter reports a plugin discovery deprecation warning.
- JMeter successfully reports its installed version.
- Conservative browser parallelism is recommended due
  to available system memory.
- Windows 10 compatibility requires verification before
  selecting the final Playwright and browser versions.

## 7. Browser Environment

### 7.1 Browser Configuration

| Browser ID | Playwright Project | Browser Engine | Device Preset |
|---|---|---|---|
| BRW-001 | chromium | Chromium | Desktop Chrome |
| BRW-002 | firefox | Gecko | Desktop Firefox |
| BRW-003 | webkit | WebKit | Desktop Safari |

Exact browser binary versions were not recorded.

The Desktop Safari preset represents Playwright WebKit
configuration rather than execution in the native Safari browser.

### 7.2 Browser Execution Records

| Browser Project | Recorded Executions | Passed | Failed |
|---|---:|---:|---:|
| Chromium | 2 | 2 | 0 |
| Firefox | 2 | 2 | 0 |
| WebKit | 2 | 2 | 0 |
| Total | 6 | 6 | 0 |

The available execution report covers HTTPS redirection
and baseline security response header validation.

### 7.3 Device and Viewport Coverage

| Configuration | Assessment Status |
|---|---|
| Desktop Chromium | Configured |
| Desktop Firefox | Configured |
| Desktop WebKit | Configured |
| Lighthouse Desktop Profile | Assessed |
| Lighthouse Mobile Profile | Assessed |
| Playwright Mobile Chrome | Not Enabled |
| Playwright Mobile Safari | Not Enabled |
| Physical Android Device | Not Assessed |
| Physical iOS Device | Not Assessed |

Exact viewport dimensions for the recorded executions
were not documented.

## 8. Automation Environment

### 8.1 Framework Configuration

| Parameter | Configuration |
|---|---|
| Framework | Playwright Test |
| Programming Language | JavaScript |
| Test Directory | tests |
| Browser Projects | Chromium, Firefox, WebKit |
| Fully Parallel | Enabled |
| Local Workers | Framework Default |
| CI Workers | 1 |
| Local Retries | 0 |
| CI Retries | 2 |
| Reporter | HTML |
| Trace Collection | On First Retry |
| Centralized Base URL | Not Configured |
| Environment File Loading | Not Enabled |
| Mobile Browser Projects | Disabled |
| Branded Browser Channels | Disabled |

### 8.2 Dependency Configuration

| Dependency | Declared Version | Locked Version |
|---|---|---|
| @playwright/test | ^1.63.0 | 1.63.0 |
| playwright | Transitive Dependency | 1.63.0 |
| playwright-core | Transitive Dependency | 1.63.0 |
| @types/node | ^26.5.1 | 26.5.1 |

Dependency versions are maintained through the package
manifest and dependency lock file.

### 8.3 Automation Execution Configuration

| Parameter | Recorded Value |
|---|---|
| Execution Date | 2026-09-16 |
| Time Zone | Asia/Dhaka |
| Browser Projects | Chromium, Firefox, WebKit |
| Actual Workers | 6 |
| Unique Test Scenarios | 2 |
| Total Executions | 6 |
| Execution Duration | Approximately 12.75 seconds |
| Passed Executions | 6 |
| Failed Executions | 0 |
| Skipped Executions | 0 |

The recorded configuration applies to the available
security suite execution report.

### 8.4 Framework Enhancement Configuration

| Parameter | Target Configuration |
|---|---|
| Framework | Playwright Test |
| Programming Language | TypeScript |
| Initial Browser | Chromium |
| Development Mode | Headed |
| Local Development Workers | 1 |
| Local Regression Workers | Maximum 2 |
| Development Retries | 0 |
| Cross-Browser Execution | Controlled Browser Batches |
| HTML Reporting | Enabled |
| JSON Reporting | Enabled |
| JUnit Reporting | Enabled |
| Screenshots | On Failure |
| Videos | Retain on Failure |
| Traces | Retain on Failure |
| Secret Management | Environment Variables |
| Live Execution | Disabled by Default |

The target configuration defines the framework enhancement
requirements.

Implementation and compatibility verification are pending.

## 9. API Testing Environment

### 9.1 API Configuration

| Parameter | Configuration |
|---|---|
| API Base URL | https://thaura.ai/v1 |
| Primary Endpoint | /chat/completions |
| Primary HTTP Method | POST |
| Request Format | JSON |
| Standard Response Format | JSON |
| Streaming Response Format | Server-Sent Events |
| Authentication Method | Bearer API Key |
| Content-Type | application/json |
| API Testing Tools | Postman and Playwright |

### 9.2 Recorded API Constraints

| Parameter | Value |
|---|---|
| Request Rate Limit | 60 requests per minute |
| Concurrent Request Limit | 8 |
| Maximum Completion Tokens | 32,000 |
| Minimum Balance Requirement | USD 0.10 |
| Billing Model | Credit-based API usage |

These values represent the API conditions recorded
during the assessment.

API limits and billing requirements must be confirmed
before additional authorized execution.

### 9.3 API Response Coverage

| HTTP Status | Assessment Area |
|---|---|
| 200 OK | Successful request behavior |
| 400 Bad Request | Invalid or missing request parameters |
| 401 Unauthorized | Missing or invalid authentication |
| 402 Payment Required | Insufficient balance or billing restrictions |
| 429 Too Many Requests | Rate-limit behavior |

Individual expected and actual outcomes are maintained
in the API Test Catalogue and API Test Report.

### 9.4 API Credential Management

- Store API keys in environment variables.
- Exclude credentials from source code.
- Exclude authentication headers from public logs.
- Never publish actual API keys.
- Maintain separate configuration for authorized API requests.
- Revoke or rotate exposed credentials.
- Disable billable API execution by default.

## 10. Performance Testing Environment

### 10.1 JMeter Configuration

| Parameter | Configuration |
|---|---|
| Tool | Apache JMeter |
| Version | 5.6.3 |
| Target Host | thaura.ai |
| Protocol | HTTPS |
| HTTP Implementation | HttpClient4 |
| Thread Count | 20 |
| Ramp-Up Period | 10 seconds |
| Loop Count | 5 |
| HTTP Samplers | 3 |
| HTTP Method | GET |
| Follow Redirects | Enabled |
| HTTP Keep-Alive | Enabled |
| Continue on Sample Error | Enabled |

### 10.2 Target Routes

| Sampler ID | Sampler Name | Route |
|---|---|---|
| JM-001 | GET Home | / |
| JM-002 | GET Pricing | /pricing |
| JM-003 | GET Constitution | /constitution |

### 10.3 Configured Result Collectors

| Result Collector | Purpose |
|---|---|
| Summary Report | Aggregate response time, throughput, and error statistics |
| Aggregate Report | Aggregated performance measurements |
| View Results Tree | Individual request and response inspection |

### 10.4 Performance Configuration Consistency

| Parameter | Value |
|---|---:|
| Configured Threads | 20 |
| Configured Loops | 5 |
| Configured HTTP Samplers | 3 |
| Calculated Primary Samples | 300 |
| Recorded Total Samples | 600 |

Calculated Primary Samples =
Threads Ã— Loops Ã— HTTP Samplers

Calculated Primary Samples = 20 Ã— 5 Ã— 3 = 300

The available test configuration does not directly reconcile
with the recorded total of 600 samples.

Raw sample results are unavailable, so the difference
remains unresolved.

### 10.5 Lighthouse Configuration

| Parameter | Configuration |
|---|---|
| Audit Tool | Lighthouse |
| Execution Interface | Chrome DevTools |
| Desktop Profile | Assessed |
| Mobile Profile | Assessed |
| Lighthouse Version | Not Recorded |
| Browser Version | Not Recorded |
| CPU Throttling | Not Recorded |
| Network Throttling | Not Recorded |
| Cache State | Not Recorded |
| Audit Repeat Count | Not Recorded |

Audit categories include:

- Performance.
- Accessibility.
- Best Practices.
- Search Engine Optimization.

Detailed measurements are maintained in the Performance
Test Report and Lighthouse Report.

## 11. Security Baseline Environment

| Component | Assessment Method |
|---|---|
| HTTPS | Browser and HTTP response inspection |
| HTTP Redirection | Playwright response and navigation checks |
| Security Headers | Browser network inspection and Playwright |
| Session Cookies | Chrome DevTools |
| Authentication | User-facing application behavior |
| Logout | Session behavior observation |
| Input Handling | Manual and automated validation |
| Data Exposure | Observable client-side inspection |
| Gateway Behavior | HTTP response and route observation |

The security assessment is restricted to externally
observable baseline controls.

Comprehensive penetration testing and internal infrastructure
assessment are outside the scope.

## 12. Test Account Configuration

| Account ID | Account Category | Assessment Purpose |
|---|---|---|
| ACC-001 | Free-Tier User | Registration, authentication, chat, and quota behavior |
| ACC-002 | Authenticated User | File processing, memory, and privacy behavior |
| ACC-003 | API Credential | Developer API authentication and contract validation |
| ACC-004 | Unauthenticated Visitor | Public pages, routing, and protected-access behavior |

Account categories represent testing roles and access conditions.

Actual email addresses, credentials, session identifiers,
and account tokens are excluded from public documentation.

## 13. Test Data Environment

| Data ID | Data Category | Assessment Purpose |
|---|---|---|
| TDG-001 | Authentication Inputs | Registration and email validation |
| TDG-002 | Session Data | Authentication persistence and logout |
| TDG-003 | Chat Messages | Free-tier quota verification |
| TDG-004 | PDF Documents | Document processing and content extraction |
| TDG-005 | Spreadsheet Files | Structured information extraction |
| TDG-006 | Image Files | Image understanding |
| TDG-007 | Invalid Files | Unsupported, empty, corrupted, or restricted files |
| TDG-008 | Memory Inputs | Cross-chat recall and isolation |
| TDG-009 | Contact Form Inputs | Required fields, email validation, and long input |
| TDG-010 | API Payloads | Request and response contract validation |
| TDG-011 | Boundary Values | Input and parameter constraints |
| TDG-012 | Public Routes | Navigation, availability, and metadata |

Detailed test data, input values, and fixture availability
are maintained in the Test Data Matrix.

## 14. Environment Dependencies

| Dependency | Purpose | Status |
|---|---|---|
| Internet Connectivity | Public application access | Required for Live Execution |
| Application Availability | Functional and technical testing | Required for Live Execution |
| Test Account Access | Authenticated application testing | Required for Live Execution |
| API Credentials | Developer API testing | Required for Live Execution |
| API Credits | Billable API requests | Required for Live Execution |
| Supported Browsers | UI automation | Configuration Pending |
| Node.js Runtime | Playwright automation | Verified |
| Java Runtime | JMeter execution | Verified |
| Test Fixtures | File and input validation | Availability Requires Review |
| Execution Authorization | Live application testing | Not Established |

## 15. Environment Limitations

- The application version was not recorded.
- Execution-specific hardware and browser versions
  are unavailable.
- Network conditions were not recorded.
- The available automation report covers two unique scenarios.
- Raw JMeter sample results are unavailable.
- The recorded JMeter sample count remains unreconciled.
- Original Lighthouse export files are unavailable.
- Some test fixtures are unavailable.
- Backend and database access are unavailable.
- Physical mobile-device coverage is outside the scope.
- Additional live testing requires appropriate authorization.

## 16. Environment Readiness Criteria

The following conditions must be satisfied before
authorized live test execution:

- Relevant tools and dependencies are installed.
- Browser binaries are compatible and available.
- Required accounts and API access are established.
- Test data and fixtures are prepared.
- Environment configuration has been reviewed.
- Credentials are securely managed.
- Execution authorization and limits are established.
- Evidence collection is configured.
- Environment limitations are documented.

## 17. References

- Project Scope
- Test Plan
- Risk Assessment
- Test Data Matrix
- API Test Catalogue
- Automation Test Catalogue
- Test Execution Records
- Performance Test Report
- Lighthouse Report
- Security Baseline Report
- Test Summary Report
