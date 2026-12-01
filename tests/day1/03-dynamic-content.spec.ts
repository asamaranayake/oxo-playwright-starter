import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 11:30 · Dynamic content.
 * Guided build: Search -> filter by category -> assert sorted prices.
 */
test.describe('Search, filter and sort', () => {
  test.fixme('filter "Hammer" then sort Price (Low - High) - prices ascending', async ({ page }) => {
    // Hint: wait for the response with page.waitForResponse, not a sleep
  });

  test.fixme('pagination - next page shows different products', async ({ page }) => {});

  test.fixme('soft assertions on the product page', async ({ page }) => {
    // Hint: expect.soft keeps going after a failure and reports everything
  });

  test.fixme('dynamic loading on The Internet (/dynamic_loading/2)', async ({ page }) => {});
});
