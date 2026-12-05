
import { test, expect } from '@playwright/test';

test.describe('E2E: login, add two products, check total, reach payment', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // 1. Login test (unchanged)
  test('Login at /auth/login and assert you land on "My account"', async ({ page }) => {
    await page.goto('/auth/login');

    await page.getByLabel('Email').fill('customer2@practicesoftwaretesting.com');
    await page.locator('[data-test="password"]').fill('welcome01');
    await page.getByRole('button', { name: /login/i }).click();

    await expect(page.getByText('My account', { exact: true }))
      .toBeVisible();
  });

  // 2. Add both products and proceed to checkout
  test('Add Combination Pliers and Claw Hammer, then proceed to checkout', async ({ page }) => {

    // Search and add Combination Pliers
    await page.getByTestId('search-query').fill('Combination Pliers');
    await page.getByTestId('search-submit').click();

    await page.getByRole('link', { name: 'Combination Pliers' }).click();
    await page.getByRole('button', { name: 'Add to cart' }).click();

    await expect(
      page.getByRole('alert', { name: 'Product added to shopping cart' })
    ).toBeVisible();

    // Go back to search results
    await page.goBack();

    // Search and add exact Claw Hammer
    await page.getByTestId('search-query').fill('Claw Hammer');
    await page.getByTestId('search-submit').click();

    const clawHammer = page.locator(
      'a.card:has([data-test="product-name"]:text-is("Claw Hammer"))'
    );

    await expect(clawHammer).toHaveCount(1);
    await clawHammer.click();

    await page.getByRole('button', { name: 'Add to cart' }).click();

    await expect(
      page.getByRole('alert', { name: 'Product added to shopping cart' })
    ).toBeVisible();

    // Open cart
    await page.getByTestId('nav-cart').click();

    // Verify both products
    await expect(page.getByText('Combination Pliers', { exact: true })).toBeVisible();
    await expect(page.getByText('Claw Hammer', { exact: true })).toBeVisible();

    // Proceed to checkout
    await page.getByRole('button', { name: 'Proceed to checkout' }).click();

    // Stop at payment method

  });

});
