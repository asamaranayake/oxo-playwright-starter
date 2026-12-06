import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 10:45 · Auto-waiting & web-first assertions.
 * No waitForTimeout anywhere. expect(locator) retries until the timeout.
 */
test.describe('Web-first assertions', () => {
  test('search updates the result list (auto-wait, no sleeps)', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('search-query').fill('pliers');
    await page.getByTestId('search-submit').click();

    // Retries until every visible name contains "Pliers"
    const names = page.getByTestId('product-name');
    await expect(names.first()).toContainText(/pliers/i);
    // Why toPass: retries the whole block until every assertion inside passes. Always give it a timeout (default 0 = no limit).
    await expect(async () => {
      const texts = await names.allInnerTexts();
      expect(texts.length).toBeGreaterThan(0);
      for (const t of texts) expect(t.toLowerCase()).toContain('pliers');
    }).toPass({ timeout: 10_000 });
  });

  test('adding to cart updates the cart badge (toHaveText)', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('product-name').filter({ hasText: 'Combination Pliers' }).click();

    await expect(page.getByTestId('product-name')).toHaveText('Combination Pliers');
    await page.getByTestId('add-to-cart').click();

    await expect(page.getByRole('alert')).toContainText('added to shopping cart');
    await expect(page.getByTestId('cart-quantity')).toHaveText('1');
  });

  test('expect.poll - wait for the API-backed product count', async ({ page, request }) => {
    const api = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';
    await expect
      // Why expect.poll: retries a non-locator value (here an API count) until it matches.
      .poll(async () => (await (await request.get(`${api}/products?page=1`)).json()).data.length)
      .toBeGreaterThan(0);
    await page.goto('/');
    await expect(page.getByTestId('product-name')).toHaveCount(9); // 9 per page
  });
});
