import { test, expect } from '@playwright/test';

/**
 * 09:20 Setup check - everyone must see this go green before we move on.
 *   npx playwright test tests/00-smoke.spec.ts
 */
test('@smoke Toolshop home page loads and lists products', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Practice Software Testing/);
  await expect(page.getByTestId('nav-home')).toBeVisible();
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
