import { test, expect } from '@playwright/test';
import { LoginPage, AccountPage, ProductListPage, ProductDetailPage, CheckoutPage } from '../../src/pages';
import { users } from '../../src/data/users';
import { testAddress } from '../../src/data/addresses';

/**
 * Day 2 · Block 09:15 · Page Object Model - the Day 1 tests, refactored.
 * Compare with tests/day1/03-dynamic-content.spec.ts and 05-mini-project.spec.ts.
 * Page objects expose locators and intent-revealing actions. Assertions stay in the test.
 */
test('sorted prices after filtering (POM version)', async ({ page }) => {
  const products = new ProductListPage(page);
  await products.goto();
  await products.filterByCategory('Hammer');
  await expect(products.productNames.first()).toContainText(/hammer/i);
  // Note: sortBy() already waits for the sorted API response, so the next line reads a stable grid.
  await products.sortBy('price,asc');

  const prices = await products.prices();
  // Why [...prices]: sort() changes the array in place; we sort a copy and compare it with the original order.
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('E2E mini-project (POM version)', async ({ page }) => {
  const login = new LoginPage(page);
  const account = new AccountPage(page);
  const products = new ProductListPage(page);
  const product = new ProductDetailPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  // Why customer2: the auth setup logs in as 'customer'. A different account keeps the two from interfering.
  await login.login(users.customer2.email, users.customer2.password);
  await expect(account.title).toHaveText('My account');

  let expectedTotal = 0;
  for (const [term, name] of [['pliers', 'Combination Pliers'], ['hammer', 'Claw Hammer']]) {
    await products.header.goHome();
    await products.search(term);
    await products.openProduct(name);
    await expect(product.name).toHaveText(name);
    expectedTotal += await product.price();
    await product.addToCart();
    await expect(product.toast).toContainText('added to shopping cart');
  }
  await expect(products.header.cartQuantity).toHaveText('2');

  await products.header.openCart();
  await expect(checkout.itemTitles).toHaveCount(2);
  // Why toBeCloseTo: money as floating point (0.1 + 0.2 !== 0.3); 2 = compare to 2 decimals.
  expect(await checkout.totalAmount()).toBeCloseTo(expectedTotal, 2);

  await checkout.goToPayment(testAddress);
  await expect(checkout.paymentMethod).toBeVisible();
});

test('unknown user sees a login error (POM version)', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  // Never use a real demo account here: repeated wrong passwords can lock it for everyone.
  await login.login(`nobody-${Date.now()}@example.com`, 'wrong-password');
  await expect(login.error).toBeVisible();
});
