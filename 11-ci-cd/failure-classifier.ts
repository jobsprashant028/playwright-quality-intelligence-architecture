export type FailureClass = 'flaky' | 'environment' | 'locator' | 'application-bug' | 'test-logic';
export function classifyFailure(message: string): FailureClass {
  if (/timeout/i.test(message)) return 'flaky';
  if (/locator/i.test(message)) return 'locator';
  return 'application-bug';
}
