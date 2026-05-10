// Central place for beforeEach/afterEach utilities if the team needs shared hooks.
export async function attachRunMetadata() {
  return { generatedAt: new Date().toISOString() };
}
