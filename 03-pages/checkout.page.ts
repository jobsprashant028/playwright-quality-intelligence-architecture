import type { Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}
  async submitOrder() { await this.page.getByRole('button', { name: /place order/i }).click(); }
}
