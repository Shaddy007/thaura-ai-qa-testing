# API Test Report

## 1. Overview

| Field | Details |
|---|---|
| Application | Thaura AI |
| Endpoint | https://thaura.ai/v1/chat/completions |
| HTTP Method | POST |
| Content Type | application/json |
| Automation Tool | Playwright |
| API Client | Postman |

## 2. API Assessment Summary

| Metric | Count |
|---|---:|
| Implemented API Scenarios | 14 |
| Documented API Checks | 7 |
| Passed Documented Checks | 7 |
| Failed Documented Checks | 0 |

Implemented scenarios and documented checks are separate
inventories. These seven checks are already included in the
project's documented test results.

## 3. Recorded Results

| Check ID | Scenario | Actual Result | Status |
|---|---|---|---|
| TC-021 | Missing API key | HTTP 401 reported. | Passed | 
| TC-022 | Invalid API key | HTTP 401 reported. | Passed | 
| TC-023 | Zero-balance API key | HTTP 402 Payment Required; insufficient_balance; USD 0.10 minimum. | Passed | 
| TC-024 | API rate limit | Rate limiting reported at 60 requests per minute. | Passed | 
| TC-025 | API concurrency limit | Concurrency limiting reported at 8 concurrent requests. | Passed | 
| TC-026 | Completion token cap | Completion token cap confirmed in the assessment record. | Passed | 
| TC-027 | Token parameter precedence | Expected precedence reported. | Passed | 

## 4. Implementation Coverage

The original API automation source covers:

- Required parameter validation.
- Invalid parameter types.
- Boundary value validation.
- Token parameter precedence.
- Accepted and rejected parameters.
- Authentication and billing restrictions.
- Concurrent request restrictions.
- Streaming and non-streaming responses.
- Token usage accounting.

## 5. Assessment Limitations

The available Playwright execution report contains website
security tests rather than API test executions.

The API outcomes are therefore based on the assessment
execution record. Related test IDs indicate coverage
relationships, not proof of separate automated execution.

The original concurrency scenario checks for at least one
HTTP 429 response among 15 concurrent requests. This does
not independently establish the exact concurrency threshold.

The precedence assertion verifies a completion count of no
more than 15 tokens but does not conclusively establish
parameter precedence.

The ignored-parameter assertion checks that the response
is not HTTP 400. It does not independently demonstrate a
successful response or that the parameter was ignored.

API parameter-validation comments in the original automation
source reference D-003. The registered D-003 finding concerns
memory retrieval. No additional API defect is created from
these comments without corresponding defect evidence.

## 6. Conclusion

The assessment records seven successful API checks covering
authentication, billing restrictions, rate limiting,
concurrency and token parameter behavior.

No additional API execution outcomes are claimed.
