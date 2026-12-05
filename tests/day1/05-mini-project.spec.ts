import { test, expect, Page } from '@playwright/test';

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */

// Search for a product, open the one with this exact name, add it to the cart and return its price.
async function addProduct(page: Page, name: string): Promise<number> {
  await page.getByTestId('search-query').fill(name);
  await page.getByTestId('search-submit').click();

  // Exact match, so "Claw Hammer" does not pick "Claw Hammer with Shock Reduction Grip".
  await page.getByTestId('product-name').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).click();
  await expect(page.getByTestId('product-name')).toHaveText(name);

  const price = Number(await page.getByTestId('unit-price').innerText());
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByRole('alert')).toContainText('added to shopping cart');
  return price;
}

test('E2E: login, add two products, check total, reach payment', async ({ page }) => {
  // 1. Login
  await page.goto('/auth/login');
  await page.getByTestId('email').fill('customer2@practicesoftwaretesting.com');
  await page.getByTestId('password').fill('welcome01');
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('page-title')).toHaveText('My account');

  // 2 + 3. Add two products
  await page.goto('/');
  const pliers = await addProduct(page, 'Combination Pliers');
  await page.goto('/');
  const hammer = await addProduct(page, 'Claw Hammer');
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // 4. Cart total = sum of both prices
  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('cart-total')).toHaveText(`$${(pliers + hammer).toFixed(2)}`);

  // 5. Checkout up to the payment step (do NOT confirm)
  await page.getByTestId('proceed-1').click();
  await page.getByTestId('proceed-2').click();

  // Billing address - fill the required fields so "Proceed" becomes enabled
  await page.getByLabel('Country').selectOption({ label: 'Germany' });
  await page.getByLabel('Postal code').fill('60311');
  await page.getByLabel('House number').fill('1');
  await page.getByLabel('State').fill('Hessen');
  await page.getByTestId('proceed-3').click();
  await expect(page.getByTestId('payment-method')).toBeVisible();
});
