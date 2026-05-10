import type { APIRequestContext } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}
  async getHealth() { return this.request.get('/health'); }
}
