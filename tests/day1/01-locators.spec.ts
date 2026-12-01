import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 09:40 · Locator Golf 🏌️
 * Find the SHORTEST STABLE locator for each element on the Toolshop home page.
 * Priority: getByRole / getByLabel / getByText  >  getByTestId  >  CSS  >  nth()
 * Tip: `npm run codegen` -> "Pick locator". Use it to learn, then improve on it.
 * Remove `.fixme` when your test is ready.
 */
test.describe('Locator Golf - Toolshop home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test.fixme('1. search box', async ({ page }) => {});
  test.fixme('2. sign in link', async ({ page }) => {});
  test.fixme('3. sort dropdown', async ({ page }) => {});
  test.fixme('4. the "Hammer" category filter checkbox', async ({ page }) => {});
  test.fixme('5. the "Combination Pliers" product card', async ({ page }) => {});
  test.fixme('6. the price inside that card', async ({ page }) => {});
  test.fixme('7. all out-of-stock cards', async ({ page }) => {});
  test.fixme('8. the first product name on the page', async ({ page }) => {});
});
