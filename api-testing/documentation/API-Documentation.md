# Thaura AI API Documentation

## 1. Endpoint

- Base URL: https://thaura.ai/v1
- Endpoint: /chat/completions
- Method: POST
- Content-Type: application/json

## 2. Authentication

Use the Authorization header with the Bearer scheme.

```http
Authorization: Bearer {{api_key}}
Content-Type: application/json
```

Credential values are private configuration inputs and
must not be committed to the repository.

## 3. Minimal Request

```json
{
  "model": "thaura",
  "messages": [
    {
      "role": "user",
      "content": "Hi"
    }
  ]
}
```

## 4. Request Parameters

| Parameter | Assessment Coverage |
|---|---|
| model | Model identifier: thaura |
| messages | Required conversation input |
| stream | Boolean streaming flag |
| temperature | Out-of-range validation |
| max_tokens | Token parameter compatibility |
| max_completion_tokens | Reported completion cap of 32000 |
| user | Accepted-but-ignored parameter assessment |
| function_call | Unsupported parameter assessment |

## 5. HTTP Response Codes

| Code | Meaning |
|---|---|
| 200 | Successful request |
| 400 | Invalid request |
| 401 | Missing or invalid authentication |
| 402 | Insufficient API balance |
| 429 | Request or concurrency limit exceeded |

The recorded assessment reports a minimum balance of
USD 0.10, a rate limit of 60 requests per minute and a
concurrency limit of 8 requests.

These are recorded assessment values, not independently
verified current service guarantees.

## 6. Response Validation

The non-streaming test checks the presence of the response
identifier, the chat.completion object value, the assistant
role and usage-token accounting.

Token accounting condition:

```text
total_tokens = prompt_tokens + completion_tokens
```

The streaming test checks for SSE data chunks and the
data: [DONE] completion marker.

The included JSON schema describes minimum expected response
fields and is not an exhaustive official API specification.

## 7. Postman Collection

1. Import the collection and environment JSON files.
2. Select the Thaura AI API Environment.
3. Review the request and assertions before execution.
4. Supply private credentials only when authorized to test.
5. Record actual responses before assigning execution status.

The concurrent request scenario is documented in the test
catalogue rather than included as a sequential Postman request.

Importing the collection does not execute API requests.
Live requests may consume credits. Do not run the entire
collection without authorization and an appropriate budget.

## 8. Supporting Files

- [API Test Cases](API-Test-Cases.xlsx)
- [API Test Report](API-Test-Report.md)
- [Postman Collection](../postman/Thaura-API.postman_collection.json)
- [Postman Environment](../postman/Thaura-API.postman_environment.json)
- [API Test Data](../data/api-test-data.json)
- [Response Schema](../schemas/chat-completion.schema.json)
