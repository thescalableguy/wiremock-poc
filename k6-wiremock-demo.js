import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  vus: 10,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.02'],
    http_req_duration: ['p(95)<1200'],
  },
};

export default function () {
  const base = __ENV.BASE_URL || 'http://localhost:8081';
  const inv = http.get(`${base}/inventory?sku=ABC123`);
  check(inv, { 'inventory 200': r => r.status === 200 });

  const price = http.get(`${base}/pricing?sku=ABC123`);
  check(price, { 'pricing 200': r => r.status === 200 });

  sleep(1);
}
