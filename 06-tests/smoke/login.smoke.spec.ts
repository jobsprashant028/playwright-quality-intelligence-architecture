import { test, expect } from '../../02-core/base-test';

test('@smoke user can open login page', async ({ loginPage, page }) => {
  await loginPage.goto();
  await expect(page).toHaveURL(/login/);
});
