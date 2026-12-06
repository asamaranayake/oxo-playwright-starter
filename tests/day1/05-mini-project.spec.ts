import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 14:45 · Mini-project.
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Uses customer2 so it does not collide with the Day 2 auth setup (customer).
 */
// Why env with defaults: the same test runs against the public site or a local Toolshop by changing .env only.
const email = process.env.CUSTOMER2_EMAIL ?? 'customer2@practicesoftwaretesting.com';
const password = process.env.DEMO_PASSWORD ?? 'welcome01';

// Why a helper: the same 'search -> open -> add' steps run twice. (On Day 2 this becomes page objects.)
async function addToCart(page: import('@playwright/test').Page, search: string, name: string) {
  await page.getByTestId('nav-home').click();
  await page.getByTestId('search-query').fill(search);
  await page.getByTestId('search-submit').click();
  await page.getByRole('heading', { name, exact: true }).click(); // exact: there are 4 "Claw Hammer..." products
  await expect(page.getByTestId('product-name')).toHaveText(name);
  const price = Number(await page.getByTestId('unit-price').innerText());
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByRole('alert')).toContainText('added to shopping cart');
  return price;
}

test('E2E: login, add two products, check total, reach payment', async ({ page }) => {
  // 1. Login
  await page.goto('/auth/login');
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('page-title')).toHaveText('My account');

  // 2-3. Search and add two items
  const p1 = await addToCart(page, 'pliers', 'Combination Pliers');
  const p2 = await addToCart(page, 'hammer', 'Claw Hammer');
  await expect(page.getByTestId('cart-quantity')).toHaveText('2');

  // 4. Cart total = sum of line prices
  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('product-title')).toHaveCount(2);
  const total = Number((await page.getByTestId('cart-total').innerText()).replace(/[^0-9.]/g, ''));
  // Why toBeCloseTo: floating-point money; compare to 2 decimals.
  expect(total).toBeCloseTo(p1 + p2, 2);

  // 5. Checkout up to payment
  await page.getByTestId('proceed-1').click();
  await page.getByTestId('proceed-2').click(); // "already logged in" step  (GUESS: data-test name)
  await page.getByTestId('country').selectOption('NL');
  await page.getByTestId('postal_code').fill('1011 AB');
  await page.getByTestId('house_number').fill('1');
  await page.getByTestId('street').fill('Teststraat');
  await page.getByTestId('city').fill('Amsterdam');
  await page.getByTestId('state').fill('Noord-Holland');
  await page.getByTestId('proceed-3').click();

  await expect(page.getByTestId('payment-method')).toBeVisible();
  // We stop here - no orders placed on the shared demo site during class.
});
