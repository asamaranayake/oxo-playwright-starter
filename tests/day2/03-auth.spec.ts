import { test, expect } from '../../src/fixtures/auth';
import { AccountPage } from '../../src/pages';

/**
 * Day 2 · Block 11:30 · Authentication & storage state.
 * Measure it: run this file, then compare with tests/day2/01-pom.spec.ts (which logs in through the UI).
 */
test('customer starts already logged in', async ({ customerPage }) => {
  const account = new AccountPage(customerPage);
  await account.goto();
  await expect(account.title).toHaveText('My account');
  await expect(account.header.signIn).toBeHidden();
});

test('admin starts already logged in and can open the admin area', async ({ adminPage }) => {
  await adminPage.goto('/admin/dashboard');
  await expect(adminPage).toHaveURL(/\/admin/);
  await expect(adminPage.getByTestId('nav-menu')).toBeVisible();
});

test('a customer cannot use the admin area', async ({ customerPage }) => {
  await customerPage.goto('/admin/dashboard');
  await expect(customerPage).not.toHaveURL(/\/admin\/dashboard/); // GUESS: app redirects non-admins
});

test('anonymous visitors see "Sign in"', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('nav-sign-in')).toBeVisible();
});
