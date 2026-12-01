import { TestInfo } from '@playwright/test';

/**
 * Unique, parallel-safe test data. Include the worker index + a timestamp so
 * 12 people running 4 workers each never collide on the shared demo site.
 */
export function uniqueId(info: TestInfo): string {
  return `${info.workerIndex}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export function brandData(info: TestInfo) {
  const id = uniqueId(info);
  return { name: `OXO Brand ${id}`, slug: `oxo-brand-${id}` };
}
