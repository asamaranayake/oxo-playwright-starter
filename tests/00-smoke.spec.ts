import { test, expect } from '@playwright/test';

/**
 * 09:20 Setup check - everyone must see this go green before we move on.
 *   npx playwright test tests/00-smoke.spec.ts
 */
test('@smoke Toolshop home page loads and lists products', async ({ page }) => {
  // What: '/' is resolved against baseURL (playwright.config.ts), so this opens the Toolshop home page.
  await page.goto('/');

  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(page.getByTestId('nav-home')).toBeVisible();
  // Why web-first: expect(locator) retries until the products have loaded (up to 5 s). No sleeps needed.
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
