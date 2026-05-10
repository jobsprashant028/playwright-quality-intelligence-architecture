import type { BrowserContext } from '@playwright/test';

export async function prepareContext(context: BrowserContext) {
  await context.clearCookies();
}
