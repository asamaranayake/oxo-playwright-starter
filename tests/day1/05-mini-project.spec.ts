import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */
test('E2E: login, add two products, check total, reach payment', async ({ page }) => {
  const toNumber = (text: string) => Number(text.replace(/[^0-9.]/g, ''));

  // 1. Login at /auth/login and assert you land on "My account"
  await page.goto('/auth/login');
  await page.getByPlaceholder('Your email').fill('customer2@practicesoftwaretesting.com');
  await page.getByPlaceholder('Your password').fill('welcome01');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page).toHaveURL(/\/account/);
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

  // 2. Search and add "Combination Pliers"
  await page.goto('/');
  await page.getByTestId('search-query').fill('Combination Pliers');
  await page.getByTestId('search-submit').click();
  await page.getByTestId('product-name').filter({ hasText: /^\s*Combination Pliers\s*$/ }).click();
  const pliersPrice = toNumber(await page.getByTestId('unit-price').innerText());
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('1');

  // 3. Search and add the exact "Claw Hammer"
  await page.goto('/');
  await page.getByTestId('search-query').fill('Claw Hammer');
  await page.getByTestId('search-submit').click();
  await page.getByTestId('product-name').filter({ hasText: /^\s*Claw Hammer\s*$/ }).click();
  const hammerPrice = toNumber(await page.getByTestId('unit-price').innerText());
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // 4. Open the cart and assert cart-total = sum of the two prices
  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('cart-total')).toContainText((pliersPrice + hammerPrice).toFixed(2));

  // 5. Proceed through checkout until the payment-method select is visible
    // 5. Proceed through checkout until the payment-method select is visible
  const proceed = page.getByRole('button', { name: 'Proceed to checkout' });

  await proceed.click();                                                   // Cart -> Sign in
  await expect(page.getByText('you are already logged in')).toBeVisible();
  await proceed.click();                                                   // Sign in -> Billing Address

  await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible();
  await page.getByLabel('Country').selectOption({ index: 1 });
  await page.getByPlaceholder('Your Postcode *').fill('00100');
  await page.getByPlaceholder('e.g. 42 *').fill('42');
  await page.getByLabel('Street').fill('123 Test Street');
  await page.getByLabel('City').fill('Colombo');
  await page.getByPlaceholder('State *').fill('Western');
  await proceed.click();                                                   // Billing Address -> Payment

  // Stop here - never choose a payment method or place an order
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
  await expect(page.getByRole('combobox')).toBeVisible();
});