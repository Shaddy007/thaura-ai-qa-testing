# Performance Test Report

## 1. Scope

The JMeter assessment covers public route response time and stability for `/`, `/pricing` and `/constitution`. The related project coverage is SCP-013 and documented check TC-041.

## 2. Recorded Test Configuration

| Setting | Value |
|---|---|
| Target | https://thaura.ai |
| Tool | Apache JMeter 5.6.3 (saved plan version) |
| Threads | 20 |
| Ramp-up | 10 seconds |
| Loop count | 5 (saved plan) |
| Request method | GET |
| Configured HTTP samplers | 3 |

## 3. Recorded Results

| Metric | Result |
|---|---:|
| Reported samples | 600 |
| Error rate | 0.00% |
| Average response time | 278 ms |
| Throughput | 9.6 requests/sec |
| Documented load stability check | Passed |

No request failures were reported under the recorded test conditions. The assessment does not establish maximum service capacity or a contractual latency target.

## 4. Result Integrity

The saved JMX configures 20 threads, five loops and three HTTP samplers, corresponding to 300 configured sampler invocations. The execution record reports 600 samples. The source does not contain raw JTL results to reconcile these figures. The reported count is retained unchanged. No route-specific latency or percentile data is inferred.

## 5. Conclusion

The recorded load stability check passed based on the reported zero error rate. No new performance test was run. Lighthouse results are covered separately in the web quality assessment.

## 6. Supporting Records

- [JMeter test plan](../../performance/jmeter/Thaura-Load-Test.jmx)
- [Load test configuration](../../performance/jmeter/README.md)
- [Performance metrics](../../performance/jmeter/Performance-Metrics.xlsx)
- [Recorded metrics](../../evidence/performance/recorded-jmeter-results.json)
