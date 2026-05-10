import type { APIRequestContext } from '@playwright/test';
export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}
}
