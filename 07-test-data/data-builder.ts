export function buildUser(overrides: Partial<{name: string; email: string}> = {}) {
  return { name: 'Test User', email: `user-${Date.now()}@example.com`, ...overrides };
}
