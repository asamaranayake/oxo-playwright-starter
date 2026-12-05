import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 10:45 · "Spot the flake" 🕵️
 * Four tests that sometimes pass and sometimes fail. Explain WHY each is flaky, then fix one.
 * They live outside tests/ so `npx playwright test` ignores them. Run them with:
 *   npm run test:flaky
 */
test.describe('Spot the flake', () => {
  test('A - reads text before the search has finished', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('search-query').fill('pliers');
    await page.getByTestId('search-submit').click();
    const first = await page.getByTestId('product-name').first().innerText(); // not retried!
    expect(first.toLowerCase()).toContain('pliers');
  });

  test('B - a fixed sleep instead of a condition', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('sort').selectOption('price,desc');
    await page.waitForTimeout(500); // sometimes enough, sometimes not
    const prices = await page.getByTestId('product-price').allInnerTexts();
    const n = prices.map((p) => Number(p.replace(/[^0-9.]/g, '')));
    expect(n).toEqual([...n].sort((a, b) => b - a));
  });

  test('C - count read once instead of asserted', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Hammer', { exact: true }).check();
    const count = await page.getByTestId('product-name').count(); // snapshot, not retried
    expect(count).toBeLessThan(10);
  });

  test('D - depends on shared data that other people change', async ({ page }) => {
    await page.goto('/');

    const brands = page.locator('[data-test^="brand-"]');
    await expect(page.getByRole('heading', { name: 'By brand:' })).toBeVisible();
    await expect(brands.first()).toBeVisible();
  });
});
