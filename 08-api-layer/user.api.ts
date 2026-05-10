import type { APIRequestContext } from '@playwright/test';
export class UserApi {
  constructor(private readonly request: APIRequestContext) {}
}
