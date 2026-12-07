const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ExcelJS = require('exceljs');

const ROOT = path.resolve(__dirname, '..');
const API_DIR = path.join(ROOT, 'api-testing');

const ENDPOINT =
  'https://thaura.ai/v1/chat/completions';

const BASE_PAYLOAD = {
  model: 'thaura',
  messages: [
    { role: 'user', content: 'Hi' }
  ]
};

const AUTH = {
  valid: 'Bearer {{api_key}}',
  zeroBalance: 'Bearer {{zero_balance_key}}',
  invalid: 'Bearer fake_key_999999',
  malformed: 'JustSomeRandomTextNoBearer'
};

// API scenarios from the original automation source.

const cases = [
  {
    id: 'API-001',
    category: 'Parameter Validation',
    scenario: 'Missing required messages parameter',
    auth: AUTH.valid,
    body: { model: 'thaura' },
    expected: 'HTTP 400',
    statusCode: 400
  },
  {
    id: 'API-002',
    category: 'Parameter Validation',
    scenario: 'Invalid stream data type',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      stream: 'true'
    },
    expected: 'HTTP 400',
    statusCode: 400
  },
  {
    id: 'API-003',
    category: 'Boundary Validation',
    scenario: 'Temperature outside supported range',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      temperature: 5.5
    },
    expected: 'HTTP 400',
    statusCode: 400
  },
  {
    id: 'API-004',
    category: 'Boundary Validation',
    scenario: 'Completion token limit exceeded',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      max_completion_tokens: 32001
    },
    expected: 'HTTP 400',
    statusCode: 400,
    relatedCheck: 'TC-026'
  },
  {
    id: 'API-005',
    category: 'Token Management',
    scenario: 'Completion token parameter precedence',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      max_tokens: 5,
      max_completion_tokens: 15
    },
    expected: 'HTTP 200; completion_tokens <= 15',
    statusCode: 200,
    relatedCheck: 'TC-027',
    assertion: 'precedence'
  },
  {
    id: 'API-006',
    category: 'Parameter Compatibility',
    scenario: 'Accepted but ignored user parameter',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      user: 'test-user-id-123'
    },
    expected: 'Response status is not HTTP 400',
    assertion: 'not400'
  },
  {
    id: 'API-007',
    category: 'Parameter Compatibility',
    scenario: 'Unsupported function_call parameter',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      function_call: 'auto'
    },
    expected: 'HTTP 400',
    statusCode: 400
  },
  {
    id: 'API-008',
    category: 'Authentication',
    scenario: 'Missing API key',
    auth: null,
    body: BASE_PAYLOAD,
    expected: 'HTTP 401',
    statusCode: 401,
    relatedCheck: 'TC-021'
  },
  {
    id: 'API-009',
    category: 'Authentication',
    scenario: 'Malformed Authorization header',
    auth: AUTH.malformed,
    body: BASE_PAYLOAD,
    expected: 'HTTP 401',
    statusCode: 401
  },
  {
    id: 'API-010',
    category: 'Authentication',
    scenario: 'Invalid API key',
    auth: AUTH.invalid,
    body: BASE_PAYLOAD,
    expected: 'HTTP 401',
    statusCode: 401,
    relatedCheck: 'TC-022'
  },
  {
    id: 'API-011',
    category: 'Billing',
    scenario: 'Zero-balance API key',
    auth: AUTH.zeroBalance,
    body: BASE_PAYLOAD,
    expected: 'HTTP 402',
    statusCode: 402,
    relatedCheck: 'TC-023'
  },
  {
    id: 'API-012',
    category: 'Concurrency',
    scenario: 'Concurrent request limit',
    auth: AUTH.valid,
    body: BASE_PAYLOAD,
    requestCount: 15,
    expected: 'At least one response returns HTTP 429',
    relatedCheck: 'TC-025',
    concurrency: true
  },
  {
    id: 'API-013',
    category: 'Response Validation',
    scenario: 'Non-streaming response and token accounting',
    auth: AUTH.valid,
    body: BASE_PAYLOAD,
    expected: 'HTTP 200; response fields and token math',
    statusCode: 200,
    assertion: 'schema'
  },
  {
    id: 'API-014',
    category: 'Response Validation',
    scenario: 'Streaming SSE response',
    auth: AUTH.valid,
    body: {
      ...BASE_PAYLOAD,
      stream: true
    },
    expected: 'HTTP 200; data chunks and [DONE] marker',
    statusCode: 200,
    assertion: 'stream'
  }
];

// Only API outcomes documented in the assessment report.

const recordedResults = [
  [
    'TC-021',
    'API-008',
    'Missing API key',
    'HTTP 401',
    'HTTP 401 reported.',
    'Passed'
  ],
  [
    'TC-022',
    'API-010',
    'Invalid API key',
    'HTTP 401',
    'HTTP 401 reported.',
    'Passed'
  ],
  [
    'TC-023',
    'API-011',
    'Zero-balance API key',
    'HTTP 402; insufficient_balance',
    'HTTP 402 Payment Required; insufficient_balance; USD 0.10 minimum.',
    'Passed'
  ],
  [
    'TC-024',
    '',
    'API rate limit',
    'HTTP 429 at reported rate limit',
    'Rate limiting reported at 60 requests per minute.',
    'Passed'
  ],
  [
    'TC-025',
    'API-012',
    'API concurrency limit',
    'HTTP 429 at reported concurrency limit',
    'Concurrency limiting reported at 8 concurrent requests.',
    'Passed'
  ],
  [
    'TC-026',
    'API-004',
    'Completion token cap',
    '32000-token cap enforced',
    'Completion token cap confirmed in the assessment record.',
    'Passed'
  ],
  [
    'TC-027',
    'API-005',
    'Token parameter precedence',
    'max_completion_tokens takes precedence',
    'Expected precedence reported.',
    'Passed'
  ]
];

// Schema derived from the original response assertions.
// This is not an official exhaustive API schema.

const responseSchema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'Chat Completion Response',
  description: 'Minimum response fields covered by the original test assertions.',
  type: 'object',
  required: [
    'id',
    'object',
    'choices',
    'usage'
  ],
  properties: {
    id: {
      type: 'string'
    },
    object: {
      const: 'chat.completion'
    },
    choices: {
      type: 'array',
      minItems: 1,
      items: {
        type: 'object',
        required: ['message'],
        properties: {
          message: {
            type: 'object',
            required: ['role'],
            properties: {
              role: {
                const: 'assistant'
              }
            }
          }
        }
      }
    },
    usage: {
      type: 'object',
      required: [
        'prompt_tokens',
        'completion_tokens',
        'total_tokens'
      ],
      properties: {
        prompt_tokens: {
          type: 'integer',
          minimum: 0
        },
        completion_tokens: {
          type: 'integer',
          minimum: 0
        },
        total_tokens: {
          type: 'integer',
          minimum: 0
        }
      }
    }
  }
};

function getAssertions(item) {
  const lines = [];

  if (item.statusCode !== undefined) {
    lines.push(
      `pm.test("HTTP ${item.statusCode}", function () {`,
      `  pm.response.to.have.status(${item.statusCode});`,
      '});'
    );
  }

  if (item.assertion === 'not400') {
    lines.push(
      'pm.test("Request is not rejected with HTTP 400", function () {',
      '  pm.expect(pm.response.code).not.to.eql(400);',
      '});'
    );
  }

  if (item.assertion === 'precedence') {
    lines.push(
      'if (pm.response.code === 200) {',
      '  const body = pm.response.json();',
      '  pm.test("Completion token count does not exceed 15", function () {',
      '    pm.expect(body.usage.completion_tokens).to.be.at.most(15);',
      '  });',
      '}'
    );
  }

  if (item.assertion === 'schema') {
    lines.push(
      'if (pm.response.code === 200) {',
      '  const body = pm.response.json();',
      '  pm.test("Required response fields", function () {',
      '    pm.expect(body).to.have.property("id");',
      '    pm.expect(body.object).to.eql("chat.completion");',
      '    pm.expect(body.choices[0].message.role).to.eql("assistant");',
      '  });',
      '  pm.test("Token accounting", function () {',
      '    const usage = body.usage;',
      '    pm.expect(usage.total_tokens).to.eql(',
      '      usage.prompt_tokens + usage.completion_tokens',
      '    );',
      '  });',
      '}'
    );
  }

  if (item.assertion === 'stream') {
    lines.push(
      'if (pm.response.code === 200) {',
      '  pm.test("SSE data and completion marker", function () {',
      '    const body = pm.response.text();',
      '    pm.expect(body).to.include("data: {");',
      '    pm.expect(body).to.include("data: [DONE]");',
      '  });',
      '}'
    );
  }

  return lines;
}

// Postman collection.
// Concurrency is excluded from the collection because
// it requires a separate authorized concurrent execution.

function createPostmanCollection() {
  const folders = new Map();

  for (const item of cases) {
    if (item.concurrency) continue;

    const headers = [
      {
        key: 'Content-Type',
        value: 'application/json'
      }
    ];

    if (item.auth) {
      headers.push({
        key: 'Authorization',
        value: item.auth
      });
    }

    const request = {
      name: `${item.id} - ${item.scenario}`,
      event: [
        {
          listen: 'test',
          script: {
            type: 'text/javascript',
            exec: getAssertions(item)
          }
        }
      ],
      request: {
        auth: {
          type: 'noauth'
        },
        method: 'POST',
        header: headers,
        body: {
          mode: 'raw',
          raw: JSON.stringify(item.body, null, 2),
          options: {
            raw: {
              language: 'json'
            }
          }
        },
        url: '{{base_url}}/chat/completions',
        description: `Expected: ${item.expected}`
      },
      response: []
    };

    if (!folders.has(item.category)) {
      folders.set(item.category, []);
    }

    folders.get(item.category).push(request);
  }

  return {
    info: {
      name: 'Thaura AI API Testing',
      description:
        'Source-based API contract tests. ' +
        'Import and review before sending requests. ' +
        'Live execution may consume API credits.',
      schema:
        'https://schema.getpostman.com/json/collection/v2.1.0/collection.json'
    },
    auth: {
      type: 'noauth'
    },
    item: [...folders].map(([name, items]) => ({
      name,
      item: items
    }))
  };
}

// Empty credential placeholders.

const environment = {
  name: 'Thaura AI API Environment',
  values: [
    {
      key: 'base_url',
      value: 'https://thaura.ai/v1',
      type: 'default',
      enabled: true
    },
    {
      key: 'api_key',
      value: '',
      type: 'secret',
      enabled: true
    },
    {
      key: 'zero_balance_key',
      value: '',
      type: 'secret',
      enabled: true
    }
  ],
  _postman_variable_scope: 'environment'
};

function addSheet(workbook, name, headers, rows, widths) {
  const sheet = workbook.addWorksheet(name, {
    views: [{
      state: 'frozen',
      xSplit: 2,
      ySplit: 1,
      showGridLines: false,
      zoomScale: 85
    }]
  });

  sheet.columns = widths.map(width => ({
    width
  }));

  sheet.addRow(headers);

  sheet.getRow(1).height = 32;

  sheet.getRow(1).eachCell(cell => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF17365D' }
    };

    cell.font = {
      name: 'Calibri',
      size: 11,
      bold: true,
      color: { argb: 'FFFFFFFF' }
    };

    cell.alignment = {
      horizontal: 'center',
      vertical: 'middle',
      wrapText: true
    };
  });

  rows.forEach((values, index) => {
    const row = sheet.addRow(values);

    const estimatedLines = values.map((value, col) =>
      String(value ?? '')
        .split('\n')
        .reduce((total, line) =>
          total + Math.max(
            1,
            Math.ceil(
              line.length /
              Math.max(widths[col] - 5, 8)
            )
          ),
          0
        )
    );

    row.height = Math.min(
      320,
      Math.max(
        36,
        Math.max(...estimatedLines) * 16 + 10
      )
    );

    row.eachCell(cell => {
      cell.font = {
        name: 'Calibri',
        size: 11,
        color: { argb: 'FF243447' }
      };

      cell.alignment = {
        vertical: 'top',
        wrapText: true
      };

      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: {
          argb: index % 2 === 0
            ? 'FFFFFFFF'
            : 'FFF0F5FA'
        }
      };

      if (cell.text === 'Passed') {
        cell.fill.fgColor.argb = 'FFE2EFDA';
        cell.font = {
          name: 'Calibri',
          bold: true,
          color: { argb: 'FF176B38' }
        };
      }
    });
  });

  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: {
      row: rows.length + 1,
      column: headers.length
    }
  };

  return sheet;
}

async function buildWorkbook(file) {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = 'SQA Engineer';
  workbook.title = 'Thaura AI API Test Cases';

  workbook.calcProperties.fullCalcOnLoad = true;

  const summary = workbook.addWorksheet('API Summary');

  summary.columns = [
    { width: 40 },
    { width: 18 }
  ];

  summary.addRow(['Metric', 'Count']);

  summary.addRow([
    'Implemented API Scenarios',
    {
      formula: "COUNTA('API Test Cases'!A2:A15)",
      result: cases.length
    }
  ]);

  summary.addRow([
    'Documented API Checks',
    {
      formula: "COUNTA('Recorded API Results'!A2:A8)",
      result: recordedResults.length
    }
  ]);

  summary.addRow([
    'Passed Documented Checks',
    {
      formula: 'COUNTIF(\'Recorded API Results\'!F2:F8,"Passed")',
      result: 7
    }
  ]);

  summary.addRow([
    'Failed Documented Checks',
    {
      formula: 'COUNTIF(\'Recorded API Results\'!F2:F8,"Failed")',
      result: 0
    }
  ]);

  summary.getRow(1).eachCell(cell => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF17365D' }
    };

    cell.font = {
      bold: true,
      color: { argb: 'FFFFFFFF' }
    };
  });

  summary.eachRow(row => {
    row.height = 27;
  });

  summary.mergeCells('A7:B10');

  summary.getCell('A7').value =
    'Implemented scenarios and documented results are separate inventories. ' +
    'Related check IDs identify coverage links, not individual automation execution evidence.';

  summary.getCell('A7').alignment = {
    vertical: 'middle',
    wrapText: true
  };

  addSheet(
    workbook,
    'API Test Cases',
    [
      'API Test ID',
      'Category',
      'Test Scenario',
      'Method',
      'Endpoint',
      'Authorization',
      'Request Body',
      'Expected Result',
      'Related Check'
    ],
    cases.map(item => [
      item.id,
      item.category,
      item.scenario,
      'POST',
      ENDPOINT,
      item.auth || 'Header omitted',
      JSON.stringify(item.body, null, 2),
      item.expected,
      item.relatedCheck || ''
    ]),
    [14, 25, 38, 12, 38, 35, 44, 45, 16]
  );

  addSheet(
    workbook,
    'Recorded API Results',
    [
      'Check ID',
      'Related API Test',
      'Test Scenario',
      'Expected Result',
      'Recorded Actual Result',
      'Status'
    ],
    recordedResults,
    [14, 20, 35, 40, 60, 15]
  );

  await workbook.xlsx.writeFile(file);

  const check = new ExcelJS.Workbook();

  await check.xlsx.readFile(file);

  assert.equal(
    check.getWorksheet('API Test Cases').actualRowCount,
    15
  );

  assert.equal(
    check.getWorksheet('Recorded API Results').actualRowCount,
    8
  );
}

const report = `# API Test Report

## 1. Overview

| Field | Details |
|---|---|
| Application | Thaura AI |
| Endpoint | ${ENDPOINT} |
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
${recordedResults.map(row =>
  '| ' + [row[0], row[2], row[4], row[5]].join(' | ') + ' | '
).join('\n')}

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
`;

const documentation = `# Thaura AI API Documentation

## 1. Endpoint

- Base URL: https://thaura.ai/v1
- Endpoint: /chat/completions
- Method: POST
- Content-Type: application/json

## 2. Authentication

Use the Authorization header with the Bearer scheme.

\`\`\`http
Authorization: Bearer {{api_key}}
Content-Type: application/json
\`\`\`

Credential values are private configuration inputs and
must not be committed to the repository.

## 3. Minimal Request

\`\`\`json
${JSON.stringify(BASE_PAYLOAD, null, 2)}
\`\`\`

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

\`\`\`text
total_tokens = prompt_tokens + completion_tokens
\`\`\`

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
`;

function writeJson(file, value) {
  fs.writeFileSync(
    file,
    JSON.stringify(value, null, 2) + '\n',
    'utf8'
  );

  JSON.parse(
    fs.readFileSync(file, 'utf8')
  );
}

async function main() {
  assert.equal(cases.length, 14);
  assert.equal(recordedResults.length, 7);

  const files = [
    'data/api-test-data.json',
    'postman/Thaura-API.postman_collection.json',
    'postman/Thaura-API.postman_environment.json',
    'schemas/chat-completion.schema.json',
    'documentation/API-Test-Cases.xlsx',
    'documentation/API-Test-Report.md',
    'documentation/API-Documentation.md'
  ];

  for (const relative of files) {
    const target = path.join(API_DIR, relative);

    assert.ok(
      !fs.existsSync(target),
      `File already exists: ${relative}`
    );
  }

  for (const relative of files) {
    fs.mkdirSync(
      path.dirname(path.join(API_DIR, relative)),
      { recursive: true }
    );
  }

  const collection = createPostmanCollection();

  const requestCount = collection.item.reduce(
    (total, folder) => total + folder.item.length,
    0
  );

  assert.equal(requestCount, 13);

  writeJson(
    path.join(API_DIR, files[0]),
    {
      endpoint: ENDPOINT,
      method: 'POST',
      defaultPayload: BASE_PAYLOAD,
      scenarios: cases
    }
  );

  writeJson(
    path.join(API_DIR, files[1]),
    collection
  );

  writeJson(
    path.join(API_DIR, files[2]),
    environment
  );

  writeJson(
    path.join(API_DIR, files[3]),
    responseSchema
  );

  await buildWorkbook(
    path.join(API_DIR, files[4])
  );

  fs.writeFileSync(
    path.join(API_DIR, files[5]),
    report,
    'utf8'
  );

  fs.writeFileSync(
    path.join(API_DIR, files[6]),
    documentation,
    'utf8'
  );

  for (const relative of files) {
    assert.ok(
      fs.existsSync(path.join(API_DIR, relative))
    );
  }

  console.log('API Test Cases: Generated');
  console.log('API Test Report: Generated');
  console.log('Postman Collection: Generated');
  console.log('Postman Environment: Generated');
  console.log('API Test Data: Generated');
  console.log('Response Schema: Generated');
  console.log('API Documentation: Generated');
  console.log('Workbook verification: PASSED');
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
