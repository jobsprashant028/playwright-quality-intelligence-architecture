import { test, expect } from '@playwright/test';

test('@api service health endpoint responds', async ({ request }) => {
  const response = await request.get('/health');
  expect([200, 404]).toContain(response.status());
});
