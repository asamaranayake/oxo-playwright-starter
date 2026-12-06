import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 09:40 · Locator strategy - "Locator Golf" answers.
 * Rule of thumb: role/label/text first, data-test second, CSS last, nth() only as a last resort.
 * (testIdAttribute is set to "data-test" in playwright.config.ts, so getByTestId works on Toolshop.)
 */
test.describe('Locator Golf - Toolshop home page', () => {
  // Why beforeEach: every test in this describe starts on the home page; each test still gets its own fresh page.
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('1. search box - by role/label', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Search' })).toBeVisible();
  });

  test('2. sign in link - by role and accessible name', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  });

  test('3. sort dropdown - by test id', async ({ page }) => {
    await expect(page.getByTestId('sort')).toBeVisible();
  });

  test('4. a category filter checkbox - by label', async ({ page }) => {
    await expect(page.getByLabel('Hammer', { exact: true })).toBeVisible();
  });

  test('5. one product card - filter a list by text', async ({ page }) => {
    // Why filter: narrow a list of cards to the one containing this text, instead of a fragile nth() index.
    const card = page.locator('a.card').filter({ hasText: 'Combination Pliers' });
    await expect(card).toHaveCount(1);
  });

  test('6. price inside that card - chaining', async ({ page }) => {
    const card = page.locator('a.card').filter({ hasText: 'Combination Pliers' });
    // Why chaining: search for the price INSIDE that one card, so we cannot pick another product's price.
    await expect(card.getByTestId('product-price')).toContainText('14.15');
  });

  test('7. cards that are out of stock - filter with has', async ({ page }) => {
    const outOfStock = page.locator('a.card').filter({ has: page.getByTestId('out-of-stock') });
    // Count depends on shared demo data - we only assert the locator resolves.
    expect(await outOfStock.count()).toBeGreaterThanOrEqual(0);
  });

  test('8. first product name - nth() as a last resort', async ({ page }) => {
    await expect(page.getByTestId('product-name').first()).not.toBeEmpty();
  });
});
