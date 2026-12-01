import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 10:45 · Auto-waiting & web-first assertions.
 * Rule of the day: waitForTimeout is banned. Use expect(locator), expect.poll or toPass.
 */
test.describe('Web-first assertions', () => {
  test.fixme('search "pliers" - every result name contains "pliers"', async ({ page }) => {
    // TODO: search-query, search-submit, then assert on product-name
  });

  test.fixme('add "Combination Pliers" to the cart - badge shows 1', async ({ page }) => {
    // TODO: open the product, add-to-cart, assert the toast and cart-quantity
  });

  test.fixme('expect.poll - API returns products, home page shows 9', async ({ page, request }) => {
    // TODO: poll GET {API_URL}/products?page=1 then assert 9 product names
  });
});
