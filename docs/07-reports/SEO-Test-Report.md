# SEO Test Report

## Scope

| Field | Details |
|---|---|
| Application | Thaura AI |
| Scope | SCP-011 — SEO and metadata |
| Related scope | SCP-014 — Asset and browser health |
| Recorded check | TC-039 |
| Related finding | D-007 |
| Assessment result | Passed |

## Recorded metadata assessment

The assessment reports that six routes returned HTTP 200 and contained unique titles, meta descriptions, canonical URLs and Open Graph tags. The recorded result applies to this grouped check, not six independently retained raw execution records.

| Route | Recorded HTTP status | Metadata result |
|---|---|---|
| `/` | 200 | Included in successful grouped check |
| `/story` | 200 | Included in successful grouped check |
| `/constitution` | 200 | Included in successful grouped check |
| `/pricing` | 200 | Included in successful grouped check |
| `/faq` | 200 | Included in successful grouped check |
| `/contact` | 200 | Included in successful grouped check |

The original automated SEO checks assert a non-empty title, conditionally validate descriptions and canonicals, and log Open Graph presence. They do not establish cross-page uniqueness or Twitter card completeness. The saved Playwright execution report does not contain SEO executions. Exact metadata values and raw page-source captures are not available.

## Asset recommendation

D-007 records `og-home.png` as the social preview image. The original priority is P4 and severity is Trivial. A PNG format alone does not establish a defect or poor loading performance. Review actual file size, visual quality and sharing-platform support before choosing an alternative format. This recommendation does not contribute to the failed-check count.

## References

- [Functional test suite](../03-test-design/Functional-Test-Suite.xlsx)
- [Defect register](../05-defect-management/Defect-Register.xlsx)
- [SEO automation implementation](../../automation/tests/ui/seo.spec.js)

No current page inspection, search ranking assessment or new execution is claimed.
