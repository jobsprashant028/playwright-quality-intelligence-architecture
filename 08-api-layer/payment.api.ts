import type { APIRequestContext } from '@playwright/test';
export class PaymentApi {
  constructor(private readonly request: APIRequestContext) {}
}
