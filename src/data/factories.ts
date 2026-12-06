import { TestInfo } from '@playwright/test';

/**
 * Unique, parallel-safe test data. Include the worker index + a timestamp so
 * 12 people running 4 workers each never collide on the shared demo site.
 */
export function uniqueId(info: TestInfo): string {
  // Why worker index + time + random: 12 people x 4 workers hit the same public API at once.
  // This combination never collides, so parallel tests never fight over the same brand name or slug.
  return `${info.workerIndex}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

// What: a data factory. Each call returns a fresh, unique brand for one test.
export function brandData(info: TestInfo) {
  const id = uniqueId(info);
  return { name: `OXO Brand ${id}`, slug: `oxo-brand-${id}` };
}
