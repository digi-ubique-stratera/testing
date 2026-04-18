// CI Smoke Test — Lightweight performance gate for every PR (~30 seconds)
// This runs in CI to catch performance regressions before merge.

import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.TEST_BASE_URL || 'http://localhost:3000';

export const options = {
  vus: 5,
  duration: '30s',
  thresholds: {
    http_req_duration: ['p(95)<3000'],  // P95 < 3 seconds
    http_req_failed: ['rate<0.05'],     // Error rate < 5%
  },
  tags: { testName: 'ci-smoke' },
};

export default function () {
  // Test the main dashboard
  const dashboard = http.get(`${BASE_URL}/`);
  check(dashboard, {
    'dashboard returns 2xx': (r) => r.status >= 200 && r.status < 300,
    'dashboard responds < 3s': (r) => r.timings.duration < 3000,
  });

  sleep(1);

  // Test factory setup page
  const factorySetup = http.get(`${BASE_URL}/masters/factory-setup`);
  check(factorySetup, {
    'factory-setup returns 2xx': (r) => r.status >= 200 && r.status < 300,
    'factory-setup responds < 3s': (r) => r.timings.duration < 3000,
  });

  sleep(1);

  // Test API endpoint
  const api = http.get(`${BASE_URL}/api/factory-api`);
  check(api, {
    'API returns response': (r) => r.status < 500,
    'API responds < 2s': (r) => r.timings.duration < 2000,
  });

  sleep(0.5);
}

export function handleSummary(data) {
  return {
    'test-results/k6-smoke-summary.json': JSON.stringify(data, null, 2),
    stdout: textSummary(data),
  };
}

function textSummary(data) {
  const lines = ['=== k6 CI Smoke Test Summary ==='];
  if (data.metrics) {
    const duration = data.metrics.http_req_duration;
    if (duration && duration.values) {
      lines.push(`  P50:  ${duration.values.med?.toFixed(0) || 'N/A'} ms`);
      lines.push(`  P90:  ${duration.values['p(90)']?.toFixed(0) || 'N/A'} ms`);
      lines.push(`  P95:  ${duration.values['p(95)']?.toFixed(0) || 'N/A'} ms`);
    }
    const failed = data.metrics.http_req_failed;
    if (failed && failed.values) {
      lines.push(`  Error Rate: ${(failed.values.rate * 100).toFixed(2)}%`);
    }
  }
  return lines.join('\n') + '\n';
}
