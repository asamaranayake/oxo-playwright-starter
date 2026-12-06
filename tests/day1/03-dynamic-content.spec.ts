import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 11:30 · Dynamic content.
 * Guided build: Search -> filter by category -> assert sorted prices.
 */
function toNumbers(prices: string[]): number[] {
  return prices.map((p) => Number(p.replace(/[^0-9.]/g, '')));
}

test.describe('Search, filter and sort', () => {
  test('filter by category then sort by price (low - high)', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Hammer', { exact: true }).check();
    await expect(page.getByTestId('product-name').first()).toContainText(/hammer/i);

    // Wait for the sorted response instead of sleeping
    const sorted = page.waitForResponse((r) => r.url().includes('sort=price,asc') && r.ok());
    await page.getByTestId('sort').selectOption('price,asc');
    await sorted;

    const prices = toNumbers(await page.getByTestId('product-price').allInnerTexts());
    expect(prices.length).toBeGreaterThan(1);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('pagination - next page shows different products', async ({ page }) => {
    await page.goto('/');
    const firstPage = await page.getByTestId('product-name').allInnerTexts();

    // Why not.toHaveText(firstPage[0]): waits until the grid has changed, instead of sleeping.
    await page.getByTestId('pagination-next').click();
    await expect(page.getByTestId('product-name').first()).not.toHaveText(firstPage[0]);
  });

  test('soft assertions - report every problem on the product page', async ({ page }) => {
    await page.goto('/');
    await page.getByTestId('product-name').filter({ hasText: 'Combination Pliers' }).click();

    // Why soft: a soft assertion records the failure and carries on, so one run reports every problem on the page.
    await expect.soft(page.getByTestId('product-name')).toHaveText('Combination Pliers');
    await expect.soft(page.getByTestId('unit-price')).toHaveText('14.15');
    await expect.soft(page.getByTestId('add-to-cart')).toBeEnabled();
    await expect.soft(page.getByTestId('product-description')).not.toBeEmpty();
  });

  test('dynamic loading on The Internet (element appears later)', async ({ page }) => {
    const heroku = process.env.HEROKU_URL ?? 'https://the-internet.herokuapp.com';
    await page.goto(`${heroku}/dynamic_loading/2`);
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10_000 });
  });
});
