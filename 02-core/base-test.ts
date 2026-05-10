import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../03-pages/login.page';
import { DashboardPage } from '../03-pages/dashboard.page';
import { ApiClient } from '../08-api-layer/api-client';

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  apiClient: ApiClient;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => await use(new LoginPage(page)),
  dashboardPage: async ({ page }, use) => await use(new DashboardPage(page)),
  apiClient: async ({ request }, use) => await use(new ApiClient(request))
});

export { expect };
