import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */
test('E2E: login, add two products, check total, reach payment', async ({ page }) => {
  // 1. Login at /auth/login and assert you land on "My account"
await page.goto('/auth/login');
await page.getByLabel('Email').fill('bicexev624@linuzer.com');
await page.getByTestId('password').fill('SessionTLHello@1');
await page.getByRole('button', { name: 'Sign in' }).click();
await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

  // 2. Search and add "Combination Pliers"
await page.goto('/');
await page.getByRole('textbox', { name: 'Search' }).fill('Combination Pliers');
await page.getByRole('button', { name: 'Search' }).click();
await page.getByRole('link', { name: /Combination Pliers/i }).first().click();
await page.getByRole('button', { name: 'Add to cart' }).click();
await expect(page.getByText('Product added to shopping cart.')).toBeVisible();

  // 3. Search and add "Claw Hammer" (careful - several products start with that name!)
await page.goto('/');
await page.getByRole('textbox', { name: 'Search' }).fill('Claw Hammer');
await page.getByRole('button', { name: 'Search' }).click();
const clawHammer = page.locator('h5[data-test="product-name"]').filter({ hasText: 'Claw Hammer' }).getByText('Claw Hammer', { exact: true });
await expect(clawHammer).toBeVisible();
await clawHammer.click();
await page.getByRole('button', { name: 'Add to cart' }).click();

  // 4. Open the cart and assert cart-total = sum of the two prices
await page.getByRole('link', { name: 'Cart' }).click();
const productRows = page.locator('tbody tr').filter({
  has: page.locator('[data-test="product-title"]')});
await expect(productRows).toHaveCount(2);
const prices = await productRows.locator('[data-test="product-price"]').allInnerTexts();
const priceValues = prices.map(price => Number(price.replace(/[^0-9.]/g, '')));
const expectedTotal = priceValues.reduce((sum, price) => sum + price, 0);
const totalText = await page.locator('[data-test="cart-total"]').innerText();
const actualTotal = Number(totalText.replace(/[^0-9.]/g, ''));
expect(actualTotal).toBeCloseTo(expectedTotal, 2);

  // 5. Proceed through checkout until the payment-method select is visible
await page.getByTestId('proceed-1').click();
await page.getByTestId('proceed-2').click();
await page.getByTestId('country').selectOption({ label: 'Sri Lanka' });
await page.getByTestId('postal_code').fill('00100');
await page.getByTestId('house_number').fill('42');
await page.getByTestId('street').fill('123 Test Street');
await page.getByTestId('city').fill('Colombo');
await page.getByTestId('state').fill('Western Province');
await page.getByTestId('proceed-3').click();
await expect(page.getByTestId('payment-method')).toBeVisible();
});
