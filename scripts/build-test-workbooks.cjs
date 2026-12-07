const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const ExcelJS = require('exceljs');

const ROOT = path.resolve(__dirname, '..');

const OUTPUT_DIR = path.join(
  ROOT,
  'docs',
  '03-test-design'
);

const COLORS = {
  navy: 'FF17365D',
  blue: 'FFE8F0F8',
  white: 'FFFFFFFF',
  text: 'FF243447',
  light: 'FFF4F7FA',
  border: 'FFD5DFEA',
  green: 'FFE2EFDA',
  greenText: 'FF176B38',
  red: 'FFFFE2E2',
  redText: 'FF9C2020',
  yellow: 'FFFFF2CC'
};

const API_KEY = '${THAURA_API_KEY}';
const ZERO_BALANCE_KEY = '${THAURA_ZERO_BALANCE_KEY}';

// Reviewed checks organized from the recorded assessment.
// Format:
// Scope, Scenario, Input, Expected, Actual, Status, Finding

const RECORDS = [
  // Authentication and Session

  [
    1,
    'Account registration',
    'New Free-tier account',
    'Registration succeeds.',
    'New Free-tier sign-up completed.',
    'Passed',
    ''
  ],
  [
    1,
    'Account login',
    'Registered Free-tier account',
    'Login succeeds.',
    'Login completed.',
    'Passed',
    ''
  ],
  [
    1,
    'Session cookie security',
    'Session cookies',
    'HttpOnly, Secure and SameSite are set.',
    'All three attributes were set.',
    'Passed',
    ''
  ],
  [
    1,
    'Logout in current browser context',
    'Authenticated session',
    'Token is invalidated in current context.',
    'Token invalidated in the same context.',
    'Passed',
    ''
  ],
  [
    1,
    'Invalid email validation',
    'testuser@invalid',
    'Reject invalid email before Name screen.',
    'Advanced to Name screen; invalid email error displayed there.',
    'Failed',
    'D-002'
  ],

  // Free-Tier Quota

  [
    2,
    'Allowed message quota',
    'Messages 1–5',
    'First five messages accepted.',
    'Messages 1–5 accepted.',
    'Passed',
    ''
  ],
  [
    2,
    'Quota exhaustion',
    'Sixth message',
    'Block sixth message.',
    'Sixth message blocked with out-of-messages modal.',
    'Passed',
    ''
  ],
  [
    2,
    'Quota enforcement across tabs',
    'Multiple tabs',
    'Quota cannot be bypassed.',
    'Server-side synchronization prevented bypass.',
    'Passed',
    ''
  ],
  [
    2,
    'Quota enforcement through API',
    'API bypass attempt',
    'Quota cannot be bypassed.',
    'Server-side synchronization prevented bypass.',
    'Passed',
    ''
  ],

  // Quota Window

  [
    3,
    'Quota reset countdown',
    'Exhausted Free-tier allowance',
    'Displayed countdown matches reported 2-hour policy.',
    'Modal displayed about 5 hours.',
    'Failed',
    'D-001'
  ],

  // File Upload

  [
    4,
    'PDF extraction',
    'PDF with known content',
    'Accurate content extraction.',
    'Accurate extraction reported against known content.',
    'Passed',
    ''
  ],
  [
    4,
    'Spreadsheet extraction',
    'Spreadsheet with known content',
    'Accurate content extraction.',
    'Accurate extraction reported against known content.',
    'Passed',
    ''
  ],
  [
    4,
    'Image extraction',
    'Image with known content',
    'Accurate content extraction.',
    'Accurate extraction reported against known content.',
    'Passed',
    ''
  ],
  [
    4,
    'Password-protected file handling',
    'Password-protected file',
    'Show clear error banner.',
    'Clean UI error banner displayed.',
    'Passed',
    ''
  ],
  [
    4,
    'Empty file handling',
    'Empty file',
    'Show clear error banner.',
    'Clean UI error banner displayed.',
    'Passed',
    ''
  ],
  [
    4,
    'Corrupted file handling',
    'Corrupted file',
    'Show clear error banner.',
    'Clean UI error banner displayed.',
    'Passed',
    ''
  ],
  [
    4,
    'Oversized file handling',
    'Oversized file',
    'Show clear error banner.',
    'Clean UI error banner displayed.',
    'Passed',
    ''
  ],

  // Memory and Incognito

  [
    5,
    'Cross-chat memory retrieval',
    'Remembered facts',
    'Information carries into new chats.',
    'Memory facts carried into new chats.',
    'Passed',
    ''
  ],
  [
    5,
    'Multiple-fact recall',
    'Favorite color and numeric ID',
    'Both facts are recalled.',
    'Color recalled; numeric ID not recalled.',
    'Failed',
    'D-003'
  ],
  [
    5,
    'Incognito isolation',
    'Normal and Incognito chats',
    'No observable persistence or leakage.',
    'No persistence or leakage observed in client-side checks.',
    'Passed',
    ''
  ],

  // Developer API

  [
    6,
    'Missing API key',
    'Authorization header omitted',
    'HTTP 401',
    'HTTP 401 reported.',
    'Passed',
    ''
  ],
  [
    6,
    'Invalid API key',
    'Authorization: Bearer invalid_test_key (example)',
    'HTTP 401',
    'HTTP 401 reported.',
    'Passed',
    ''
  ],
  [
    6,
    'API billing gate',
    `Authorization: Bearer ${ZERO_BALANCE_KEY}`,
    'HTTP 402; insufficient_balance',
    'HTTP 402; insufficient_balance; $0.10 minimum reported.',
    'Passed',
    ''
  ],
  [
    6,
    'API rate limit',
    `${API_KEY}; 60 requests/minute`,
    'HTTP 429 at limit',
    'HTTP 429 rate limiting reported.',
    'Passed',
    ''
  ],
  [
    6,
    'API concurrency limit',
    `${API_KEY}; 8 concurrent requests`,
    'HTTP 429 at limit',
    'HTTP 429 concurrency limiting reported.',
    'Passed',
    ''
  ],
  [
    6,
    'Completion token cap',
    `${API_KEY}; max_completion_tokens`,
    '32000-token cap enforced.',
    'Cap confirmed in record.',
    'Passed',
    ''
  ],
  [
    6,
    'Token parameter precedence',
    `${API_KEY}; max_tokens; max_completion_tokens`,
    'max_completion_tokens takes precedence.',
    'Precedence confirmed in record.',
    'Passed',
    ''
  ],

  // Negative and Boundary Testing

  [
    7,
    'Blank submission',
    'Blank form',
    'No unhandled error.',
    'Handled with no unhandled errors reported.',
    'Passed',
    ''
  ],
  [
    7,
    'Malformed authentication input',
    'Invalid email/password formats',
    'No unhandled error.',
    'Handled with no unhandled errors reported.',
    'Passed',
    ''
  ],
  [
    7,
    'Input overflow',
    'Maximum-length overflow',
    'No unhandled error.',
    'Handled with no unhandled errors reported.',
    'Passed',
    ''
  ],
  [
    7,
    'Invalid file types',
    'Invalid file types',
    'No unhandled error.',
    'Handled with no unhandled errors reported.',
    'Passed',
    ''
  ],

  // Public Website

  [
    8,
    'Public route availability',
    '/; /story; /constitution; /pricing; /faq; /contact; /download; /api-platform; /careers',
    'Tested routes return HTTP 200.',
    '9/9 routes returned 200 across Chromium, Firefox and WebKit, according to record.',
    'Passed',
    ''
  ],

  // Contact Form

  [
    9,
    'Required contact fields',
    'Blank submission',
    'Block submission.',
    'Blank submission blocked.',
    'Passed',
    ''
  ],
  [
    9,
    'Contact email validation',
    'Malformed email',
    'Reject invalid email.',
    'HTML5 validation rejected malformed addresses.',
    'Passed',
    ''
  ],
  [
    9,
    'Contact input overflow',
    '3,400+ characters',
    'No crash or unsafe reflection.',
    'No crash or unsanitized reflection reported.',
    'Passed',
    ''
  ],

  // Pricing

  [
    10,
    'Monthly and annual pricing',
    'Monthly/annual plans',
    'Billing values agree.',
    '$15/month; $12/month annual equivalent; $144/year.',
    'Passed',
    ''
  ],
  [
    10,
    'Annual discount',
    'Monthly $15; annual equivalent $12',
    '20% discount.',
    'Exact 20% discount confirmed.',
    'Passed',
    ''
  ],
  [
    10,
    'Cross-page pricing',
    '/pricing; /faq',
    'Pricing consistent.',
    'Pricing consistent across both pages.',
    'Passed',
    ''
  ],

  // SEO

  [
    11,
    'SEO metadata',
    'Six public routes',
    'Unique titles, descriptions, canonicals and OG tags.',
    'Unique metadata reported for all six routes.',
    'Passed',
    ''
  ],

  // Lighthouse

  [
    12,
    'Mobile Lighthouse assessment',
    'Mobile Lighthouse audit',
    'Assessment targets: score 70+; LCP <2.5s; TBT <200ms.',
    'Score 45/100; LCP 4.6s; TBT 640ms; FCP 2.8s.',
    'Failed',
    'D-006'
  ],

  // JMeter

  [
    13,
    'Concurrent load stability',
    '20 threads; 10s ramp-up; /; /pricing; /constitution',
    'No request failures under recorded load.',
    'Reported 600 samples; 0.00% errors; avg 278ms; 9.6/sec.',
    'Passed',
    ''
  ],

  // Browser Health

  [
    14,
    'Browser console and network health',
    'Console and network monitoring',
    'No unhandled console errors or failed requests.',
    'None reported.',
    'Passed',
    ''
  ],

  // Security Headers

  [
    15,
    'HTTP to HTTPS redirect',
    'HTTP navigation',
    'Redirect to HTTPS.',
    'HTTP 301/308 reported.',
    'Passed',
    ''
  ],
  [
    15,
    'Security header presence',
    'HTTP response headers',
    'Baseline security headers present.',
    'HSTS, CSP, XFO, XCTO and Referrer-Policy present; CSP unsafe-inline noted.',
    'Passed',
    ''
  ],
  [
    15,
    'Server version disclosure assessment',
    'Server header',
    'Omit version under recorded criterion.',
    'nginx/1.28.1 disclosed.',
    'Failed',
    'D-005'
  ],

  // Input Handling

  [
    16,
    'Unusual input handling',
    'Unicode; RTL; script-like input',
    'No server errors or unsafe reflection.',
    'No errors or reflection reported.',
    'Passed',
    ''
  ],
  [
    16,
    'Client-side sensitive exposure',
    'Page source; console; network',
    'No keys or stack traces observed.',
    'No secrets or stack traces reported in inspected surfaces.',
    'Passed',
    ''
  ],

  // Gateway and Routing

  [
    17,
    'Protected route browser behavior',
    'Unauthenticated /api',
    'Friendly page or redirect under assessment criterion.',
    'Raw HTTP 401 Unauthorized.',
    'Failed',
    'D-004'
  ]
];

const API_AUTH_DATA = [
  [
    'Missing key',
    'Header omitted',
    'HTTP 401',
    'TC-021',
    'Recorded result'
  ],
  [
    'Invalid / fake key',
    'Bearer invalid_test_key (example)',
    'HTTP 401',
    'TC-022',
    'Recorded result'
  ],
  [
    'Zero-balance key',
    `Bearer ${ZERO_BALANCE_KEY}`,
    'HTTP 402; insufficient_balance',
    'TC-023',
    'Recorded result'
  ],
  [
    'Malformed header',
    'Non-Bearer Authorization header (example: invalid_header)',
    'HTTP 401',
    'API script 4b',
    'Implemented test; execution result not recorded separately'
  ],
  [
    'Valid funded key',
    `Bearer ${API_KEY}`,
    'HTTP 200 for valid request',
    'API script 6a / 6b',
    'Implemented test; execution result not recorded separately'
  ]
];

const formatId = (prefix, number) =>
  `${prefix}-${String(number).padStart(3, '0')}`;

const cases = RECORDS.map((record, index) => {
  const [
    scope,
    scenario,
    input,
    expected,
    actual,
    status,
    finding
  ] = record;

  return {
    id: formatId('TC', index + 1),
    scopeId: formatId('SCP', scope),
    scenario,
    input,
    expected,
    actual,
    status,
    finding
  };
});

const fill = argb => ({
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb }
});

const cellText = (sheet, row, column) =>
  sheet.getRow(row)
    .getCell(column)
    .text.trim();

// Read recorded module results without importing
// assignment or reflection worksheets.

async function readModules(sourceFile) {
  const source = new ExcelJS.Workbook();

  await source.xlsx.readFile(sourceFile);

  const modules = [];

  const names = [
    'Task01 - Test Execution',
    'Task02 - Test Execution'
  ];

  for (const name of names) {
    const sheet = source.getWorksheet(name);

    assert.ok(
      sheet,
      `Required worksheet missing: ${name}`
    );

    for (let row = 5; row <= sheet.rowCount; row++) {
      const sourceName = cellText(sheet, row, 1);

      if (!/^Module\s+\d+:/.test(sourceName)) {
        continue;
      }

      modules.push({
        scopeId: formatId(
          'SCP',
          modules.length + 1
        ),
        name: sourceName.replace(
          /^Module\s+\d+:\s*/,
          ''
        ),
        objective: cellText(sheet, row, 2),
        status: cellText(sheet, row, 3),
        actual: cellText(sheet, row, 4)
      });
    }
  }

  assert.equal(
    modules.length,
    17,
    'Unexpected module count.'
  );

  const register = source.getWorksheet(
    'Defect Register'
  );

  assert.ok(register, 'Defect Register missing.');

  const findingIds = [];

  for (let row = 4; row <= register.rowCount; row++) {
    const id = cellText(register, row, 1);

    if (/^(D|INFO)-\d{3}$/.test(id)) {
      findingIds.push(id);
    }
  }

  const defectCount = findingIds.filter(
    id => id.startsWith('D-')
  ).length;

  const observationCount = findingIds.filter(
    id => id.startsWith('INFO-')
  ).length;

  assert.equal(defectCount, 7);
  assert.equal(observationCount, 1);

  return {
    modules,
    findingIds,
    defectCount,
    observationCount
  };
}

// Workbook styling

function createWorkbook(title) {
  const workbook = new ExcelJS.Workbook();

  workbook.creator = 'SQA Engineer';
  workbook.title = title;
  workbook.subject = 'Software Quality Assurance';
  workbook.calcProperties.fullCalcOnLoad = true;

  return workbook;
}

function createTitle(sheet, title, description, columns) {
  sheet.mergeCells(1, 1, 1, columns);

  const titleCell = sheet.getCell('A1');

  titleCell.value = title;
  titleCell.fill = fill(COLORS.navy);

  titleCell.font = {
    name: 'Calibri',
    size: 18,
    bold: true,
    color: { argb: COLORS.white }
  };

  titleCell.alignment = {
    vertical: 'middle',
    indent: 1
  };

  sheet.getRow(1).height = 38;

  if (description) {
    sheet.mergeCells(2, 1, 2, columns);

    const descriptionCell = sheet.getCell('A2');

    descriptionCell.value = description;
    descriptionCell.fill = fill(COLORS.blue);

    descriptionCell.font = {
      name: 'Calibri',
      size: 11,
      italic: true,
      color: { argb: COLORS.text }
    };

    descriptionCell.alignment = {
      wrapText: true,
      vertical: 'middle',
      indent: 1
    };

    sheet.getRow(2).height = 34;
  }
}

function styleHeader(row) {
  row.height = 30;

  row.eachCell(cell => {
    cell.fill = fill(COLORS.navy);

    cell.font = {
      name: 'Calibri',
      size: 11,
      bold: true,
      color: { argb: COLORS.white }
    };

    cell.alignment = {
      horizontal: 'center',
      vertical: 'middle',
      wrapText: true
    };
  });
}

function styleStatus(cell) {
  const status = cell.text;

  const palette = {
    Passed: [
      COLORS.green,
      COLORS.greenText
    ],
    Failed: [
      COLORS.red,
      COLORS.redText
    ],
    'Passed (with defect)': [
      COLORS.yellow,
      COLORS.text
    ],
    'Defect Logged': [
      COLORS.red,
      COLORS.redText
    ]
  };

  if (!palette[status]) return;

  const [background, foreground] =
    palette[status];

  cell.fill = fill(background);

  cell.font = {
    name: 'Calibri',
    size: 11,
    bold: true,
    color: { argb: foreground }
  };

  cell.alignment = {
    horizontal: 'center',
    vertical: 'middle',
    wrapText: true
  };
}

function addDataSheet(workbook, options) {
  const {
    name,
    title,
    description,
    headers,
    rows,
    widths,
    statusColumns = [],
    centeredColumns = []
  } = options;

  const sheet = workbook.addWorksheet(name, {
    views: [{
      state: 'frozen',
      xSplit: 2,
      ySplit: 4,
      showGridLines: false,
      zoomScale: 90
    }]
  });

  widths.forEach((width, index) => {
    sheet.getColumn(index + 1).width = width;
  });

  createTitle(
    sheet,
    title,
    description,
    headers.length
  );

  sheet.getRow(4).values = headers;

  styleHeader(sheet.getRow(4));

  rows.forEach((values, index) => {
    const row = sheet.getRow(index + 5);

    row.values = values;

    const background = index % 2 === 0
      ? COLORS.white
      : COLORS.light;

    for (
      let column = 1;
      column <= headers.length;
      column++
    ) {
      const cell = row.getCell(column);

      cell.fill = fill(background);

      cell.font = {
        name: 'Calibri',
        size: 11,
        color: { argb: COLORS.text }
      };

      cell.alignment = {
        horizontal: centeredColumns.includes(column)
          ? 'center'
          : 'left',
        vertical: 'middle',
        wrapText: true
      };

      cell.border = {
        bottom: {
          style: 'hair',
          color: { argb: COLORS.border }
        }
      };
    }

    const lineCounts = values.map(
      (value, col) =>
        String(value ?? '')
          .split('\n')
          .reduce(
            (total, line) =>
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
      400,
      Math.max(
        34,
        Math.max(...lineCounts) * 17 + 12
      )
    );

    for (const column of statusColumns) {
      styleStatus(row.getCell(column));
    }
  });

  sheet.autoFilter = {
    from: { row: 4, column: 1 },
    to: {
      row: rows.length + 4,
      column: headers.length
    }
  };

  sheet.pageSetup = {
    orientation: 'landscape',
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    paperSize: 9
  };

  return sheet;
}

function addNote(sheet, row, columns, content) {
  sheet.mergeCells(
    row,
    1,
    row,
    columns
  );

  const cell = sheet.getCell(row, 1);

  cell.value = content;
  cell.fill = fill(COLORS.blue);

  cell.font = {
    name: 'Calibri',
    size: 11,
    color: { argb: COLORS.text }
  };

  cell.alignment = {
    vertical: 'middle',
    wrapText: true,
    indent: 1
  };

  sheet.getRow(row).height = 45;
}

// Functional Test Suite

async function buildTestSuite(file, sourceData) {
  const { modules, defectCount, observationCount } =
    sourceData;

  const passed = cases.filter(
    item => item.status === 'Passed'
  ).length;

  const failed = cases.filter(
    item => item.status === 'Failed'
  ).length;

  const workbook = createWorkbook(
    'Thaura AI Functional Test Suite'
  );

  const summary = workbook.addWorksheet(
    'Test Summary',
    {
      views: [{
        showGridLines: false,
        zoomScale: 100
      }]
    }
  );

  summary.columns = [
    { width: 42 },
    { width: 18 },
    { width: 15 },
    { width: 15 }
  ];

  createTitle(
    summary,
    'THAURA AI | Test Assessment',
    '',
    4
  );

  summary.getRow(3).values = [
    'Metric',
    'Count'
  ];

  styleHeader(summary.getRow(3));

  const finalCaseRow = cases.length + 4;
  const finalModuleRow = modules.length + 4;

  const metrics = [
    [
      'Recorded assessment modules',
      {
        formula:
          `COUNTA('Module Results'!A5:A${finalModuleRow})`,
        result: modules.length
      }
    ],
    [
      'Documented checks',
      {
        formula:
          `COUNTA('Test Cases'!A5:A${finalCaseRow})`,
        result: cases.length
      }
    ],
    [
      'Passed checks',
      {
        formula:
          `COUNTIF('Test Cases'!G5:G${finalCaseRow},"Passed")`,
        result: passed
      }
    ],
    [
      'Failed checks',
      {
        formula:
          `COUNTIF('Test Cases'!G5:G${finalCaseRow},"Failed")`,
        result: failed
      }
    ],
    [
      'Logged defect records',
      defectCount
    ],
    [
      'Observations',
      observationCount
    ]
  ];

  metrics.forEach((values, index) => {
    const row = summary.getRow(index + 4);

    row.values = values;
    row.height = 30;

    row.eachCell(cell => {
      cell.fill = fill(COLORS.blue);

      cell.font = {
        name: 'Calibri',
        size: 12,
        bold: true,
        color: { argb: COLORS.text }
      };

      cell.alignment = {
        vertical: 'middle',
        wrapText: true
      };

      cell.border = {
        bottom: {
          style: 'thin',
          color: { argb: COLORS.white }
        }
      };
    });

    row.getCell(2).alignment = {
      horizontal: 'center',
      vertical: 'middle'
    };
  });

  summary.getCell('B6').fill = fill(COLORS.green);
  summary.getCell('B7').fill = fill(COLORS.red);

  summary.mergeCells('A11:D13');

  summary.getCell('A11').value =
    'Checks are organized from the recorded assessment notes; ' +
    'the source does not provide separately numbered case-level execution events. ' +
    'Failed means a recorded assessment criterion was not met, ' +
    'not necessarily a confirmed product defect.';

  summary.getCell('A11').font = {
    name: 'Calibri',
    size: 11,
    color: { argb: COLORS.text }
  };

  summary.getCell('A11').alignment = {
    vertical: 'middle',
    wrapText: true
  };

  summary.getCell('A11').fill = fill(COLORS.light);

  addDataSheet(workbook, {
    name: 'Test Cases',
    title: 'Documented Test Checks',

    description:
      'Grouped browser repetitions and load samples are not counted as separate checks. ' +
      'D-007 is a recommendation; INFO-001 is an observation.',

    headers: [
      'Check ID',
      'Scope ID',
      'Test Scenario',
      'Test Data',
      'Expected Result',
      'Recorded Actual Result',
      'Status',
      'Finding ID'
    ],

    rows: cases.map(item => [
      item.id,
      item.scopeId,
      item.scenario,
      item.input,
      item.expected,
      item.actual,
      item.status,
      item.finding
    ]),

    widths: [
      14, 14, 34, 39,
      44, 53, 14, 15
    ],

    statusColumns: [7],
    centeredColumns: [1, 2, 7, 8]
  });

  addDataSheet(workbook, {
    name: 'Module Results',
    title: 'Original Module Results',

    description:
      'Source status and verification notes retained. ' +
      'Module count is coverage, not individual test case count.',

    headers: [
      'Scope ID',
      'Test Module',
      'Scope & Objective',
      'Recorded Status',
      'Recorded Verification Notes'
    ],

    rows: modules.map(module => [
      module.scopeId,
      module.name,
      module.objective,
      module.status,
      module.actual
    ]),

    widths: [
      14, 38, 45, 23, 68
    ],

    statusColumns: [4],
    centeredColumns: [1, 4]
  });

  await workbook.xlsx.writeFile(file);
}

// Test Data Matrix

async function buildTestDataMatrix(file) {
  const workbook = createWorkbook(
    'Thaura AI Test Data Matrix'
  );

  addDataSheet(workbook, {
    name: 'Test Data Matrix',
    title: 'Test Data Matrix',

    description:
      'Inputs and configurations described in the recorded assessment. ' +
      'No fabricated credentials or fixture values.',

    headers: [
      'Data ID',
      'Check ID',
      'Scope ID',
      'Test Scenario',
      'Recorded Input / Configuration'
    ],

    rows: cases.map((item, index) => [
      formatId('TD', index + 1),
      item.id,
      item.scopeId,
      item.scenario,
      item.input
    ]),

    widths: [
      14, 14, 14, 38, 62
    ],

    centeredColumns: [1, 2, 3]
  });

  const authentication = addDataSheet(workbook, {
    name: 'API Authentication Data',
    title: 'API Authentication Data',

    description:
      'Endpoint: https://thaura.ai/v1/chat/completions | ' +
      'Credential values below are placeholders or safe examples, not actual secrets.',

    headers: [
      'Credential condition',
      'Authorization input',
      'Expected response',
      'Related check',
      'Result basis'
    ],

    rows: API_AUTH_DATA,

    widths: [
      25, 44, 28, 23, 48
    ],

    centeredColumns: [3, 4]
  });

  addNote(
    authentication,
    11,
    5,
    'Use private environment variables for actual credentials. ' +
    'Never commit .env. The two implemented-only tests are excluded ' +
    'from the recorded check totals.'
  );

  await workbook.xlsx.writeFile(file);
}

// Verification

async function verifyWorkbook(file, expectedSheets) {
  const workbook = new ExcelJS.Workbook();

  await workbook.xlsx.readFile(file);

  assert.deepEqual(
    workbook.worksheets.map(sheet => sheet.name),
    expectedSheets,
    'Unexpected worksheets found.'
  );

  for (const sheet of workbook.worksheets) {
    assert.ok(
      !/task\s*0?3|reflection/i.test(sheet.name),
      'Excluded worksheet found.'
    );

    sheet.eachRow(row => {
      row.eachCell(cell => {
        if (
          typeof cell.value === 'object' &&
          cell.value?.error
        ) {
          throw new Error(
            `Excel error: ${sheet.name}!${cell.address}`
          );
        }
      });
    });
  }

  return workbook;
}

function verifyRows(sheet, expectedRows) {
  assert.ok(sheet, 'Worksheet missing.');

  expectedRows.forEach((values, rowIndex) => {
    values.forEach((expected, columnIndex) => {
      const actual = sheet
        .getRow(rowIndex + 5)
        .getCell(columnIndex + 1)
        .text;

      assert.equal(
        actual,
        String(expected ?? ''),
        `${sheet.name}: row ${rowIndex + 5}, column ${columnIndex + 1}`
      );
    });
  });
}

async function verifySuite(file, sourceData) {
  const workbook = await verifyWorkbook(file, [
    'Test Summary',
    'Test Cases',
    'Module Results'
  ]);

  const summary = workbook.getWorksheet(
    'Test Summary'
  );

  const expectedMetrics = [
    17, 48, 42, 6, 7, 1
  ];

  expectedMetrics.forEach((expected, index) => {
    const value = summary.getCell(
      `B${index + 4}`
    ).value;

    const actual = typeof value === 'object'
      ? value.result
      : value;

    assert.equal(actual, expected);
  });

  verifyRows(
    workbook.getWorksheet('Test Cases'),
    cases.map(item => [
      item.id,
      item.scopeId,
      item.scenario,
      item.input,
      item.expected,
      item.actual,
      item.status,
      item.finding
    ])
  );

  verifyRows(
    workbook.getWorksheet('Module Results'),
    sourceData.modules.map(item => [
      item.scopeId,
      item.name,
      item.objective,
      item.status,
      item.actual
    ])
  );
}

async function verifyMatrix(file) {
  const workbook = await verifyWorkbook(file, [
    'Test Data Matrix',
    'API Authentication Data'
  ]);

  verifyRows(
    workbook.getWorksheet('Test Data Matrix'),
    cases.map((item, index) => [
      formatId('TD', index + 1),
      item.id,
      item.scopeId,
      item.scenario,
      item.input
    ])
  );

  verifyRows(
    workbook.getWorksheet('API Authentication Data'),
    API_AUTH_DATA
  );
}

// Main execution

async function main() {
  const sourceFile = process.argv[2];

  assert.ok(
    sourceFile && fs.existsSync(sourceFile),
    'Original Excel workbook is required.'
  );

  const sourceData = await readModules(sourceFile);

  assert.equal(cases.length, 48);

  assert.equal(
    cases.filter(item => item.status === 'Passed').length,
    42
  );

  assert.equal(
    cases.filter(item => item.status === 'Failed').length,
    6
  );

  for (const item of cases) {
    assert.ok(
      sourceData.modules.some(
        module => module.scopeId === item.scopeId
      ),
      `Unknown scope: ${item.scopeId}`
    );

    if (item.finding) {
      assert.ok(
        sourceData.findingIds.includes(item.finding),
        `Unknown finding: ${item.finding}`
      );
    }
  }

  fs.mkdirSync(OUTPUT_DIR, {
    recursive: true
  });

  const stage = fs.mkdtempSync(
    path.join(os.tmpdir(), 'thaura-workbooks-')
  );

  const suiteName = 'Functional-Test-Suite.xlsx';
  const matrixName = 'Test-Data-Matrix.xlsx';

  const stagedSuite = path.join(stage, suiteName);
  const stagedMatrix = path.join(stage, matrixName);

  await buildTestSuite(
    stagedSuite,
    sourceData
  );

  await buildTestDataMatrix(stagedMatrix);

  // Validate before replacing existing files.

  await verifySuite(
    stagedSuite,
    sourceData
  );

  await verifyMatrix(stagedMatrix);

  const backupDir = path.join(stage, 'backup');

  fs.mkdirSync(backupDir, {
    recursive: true
  });

  const files = [
    suiteName,
    matrixName
  ];

  for (const name of files) {
    const target = path.join(OUTPUT_DIR, name);

    if (fs.existsSync(target)) {
      fs.copyFileSync(
        target,
        path.join(backupDir, name)
      );
    }
  }

  const modified = [];

  try {
    for (const name of files) {
      const target = path.join(
        OUTPUT_DIR,
        name
      );

      modified.push(name);

      fs.copyFileSync(
        path.join(stage, name),
        target
      );
    }

    await verifySuite(
      path.join(OUTPUT_DIR, suiteName),
      sourceData
    );

    await verifyMatrix(
      path.join(OUTPUT_DIR, matrixName)
    );
  } catch (error) {
    for (const name of modified) {
      const backup = path.join(
        backupDir,
        name
      );

      const target = path.join(
        OUTPUT_DIR,
        name
      );

      try {
        if (fs.existsSync(backup)) {
          fs.copyFileSync(backup, target);
        } else if (fs.existsSync(target)) {
          fs.unlinkSync(target);
        }
      } catch (restoreError) {
        console.error(
          `Restore failed: ${name}: ${restoreError.message}`
        );
      }
    }

    console.error(`Backup location: ${backupDir}`);

    throw error;
  }

  console.log('Functional-Test-Suite.xlsx: Created');
  console.log('Test-Data-Matrix.xlsx: Created');
  console.log('Workbook verification: PASSED');
  console.log(`Backup: ${backupDir}`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
