import { test } from '../../02-core/base-test';

test('@regression dashboard loads for authenticated user', async ({ dashboardPage }) => {
  await dashboardPage.expectLoaded();
});
