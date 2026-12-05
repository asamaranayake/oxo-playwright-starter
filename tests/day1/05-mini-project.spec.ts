import { test, expect, Page } from '@playwright/test';

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */

// Test data
const USER = { email: 'customer2@practicesoftwaretesting.com', password: 'welcome01' };
const ADDRESS = { postcode: '00100', house: '42', street: '123 Test Street', city: 'Colombo', state: 'Western' };

// Converts "$14.15" -> 14.15
const toNumber = (text: string) => Number(text.replace(/[^0-9.]/g, ''));

// Searches for a product, opens it by EXACT name, adds it to the cart and returns its price
async function addToCart(page: Page, name: string, expectedCartQty: number): Promise<number> {
  await page.goto('/');
  await page.getByTestId('search-query').fill(name);
  await page.getByTestId('search-submit').click();
  await page.getByTestId('product-name').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).click();

  const price = toNumber(await page.getByTestId('unit-price').innerText());
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('cart-quantity')).toHaveText(String(expectedCartQty));
  return price;
}

test('E2E: login, add two products, check total, reach payment', async ({ page }) => {
  const proceed = page.getByRole('button', { name: 'Proceed to checkout' });

  // 1. Login at /auth/login and assert you land on "My account"
  await page.goto('/auth/login');
  await page.getByPlaceholder('Your email').fill(USER.email);
  await page.getByPlaceholder('Your password').fill(USER.password);
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page).toHaveURL(/\/account/);
  await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

  // 2. Search and add "Combination Pliers"
  const pliersPrice = await addToCart(page, 'Combination Pliers', 1);

  // 3. Search and add "Claw Hammer" (careful - several products start with that name!)
  const hammerPrice = await addToCart(page, 'Claw Hammer', 2);

  // 4. Open the cart and assert cart-total = sum of the two prices
  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('cart-total')).toContainText((pliersPrice + hammerPrice).toFixed(2));

  // 5. Proceed through checkout until the payment-method select is visible
  await proceed.click();                                     // Cart -> Sign in
  await expect(page.getByText('you are already logged in')).toBeVisible();
  await proceed.click();                                     // Sign in -> Billing Address

  await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible();
  await page.getByLabel('Country').selectOption({ index: 1 });
  await page.getByPlaceholder('Your Postcode *').fill(ADDRESS.postcode);
  await page.getByPlaceholder('e.g. 42 *').fill(ADDRESS.house);
  await page.getByLabel('Street').fill(ADDRESS.street);
  await page.getByLabel('City').fill(ADDRESS.city);
  await page.getByPlaceholder('State *').fill(ADDRESS.state);
  await proceed.click();                                     // Billing Address -> Payment

  // Stop here - never choose a payment method or place an order
  await expect(page.getByRole('heading', { name: 'Payment' })).toBeVisible();
  await expect(page.getByRole('combobox')).toBeVisible();
});