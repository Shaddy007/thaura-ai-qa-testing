# Thaura AI | JMeter Load Test

## Test configuration

| Setting | Recorded plan |
|---|---|
| JMeter version | 5.6.3 |
| Target | https://thaura.ai |
| Threads | 20 |
| Ramp-up | 10 seconds |
| Loops | 5 per thread |
| HTTP requests | GET /, GET /pricing, GET /constitution |
| HTTP implementation | HttpClient4 |
| Follow redirects | Enabled |
| Listeners | Summary Report, Aggregate Report, View Results Tree |

The JMX is the original saved test plan with a portfolio-friendly filename. Its contents are unchanged. Review the plan in JMeter without starting it. Do not execute against the public site without explicit authorization and an approved load budget.

The configured sampler count is 20 x 5 x 3 = 300 invocations. The assessment reports 600 samples; raw JTL results are unavailable for reconciliation.

## Supporting records

- [Load test plan](Thaura-Load-Test.jmx)
- [Performance metrics](Performance-Metrics.xlsx)
- [Performance test report](../../docs/07-reports/Performance-Test-Report.md)
- [Recorded metrics](../../evidence/performance/recorded-jmeter-results.json)
