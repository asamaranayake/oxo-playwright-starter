// Why rename to 'setup': only for readability. The 'setup' project in playwright.config.ts runs *.setup.ts files.
import { test as setup, expect, request } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage, AccountPage } from '../src/pages';
import { ToolshopApi } from '../src/api/ToolshopApi';
import { users } from '../src/data/users';

/**
 * Day 2 · Block 11:30 · Log in ONCE, save the session, reuse it in every test.
 * Two techniques side by side:
 *   customer -> UI login, then page.context().storageState()
 *   admin    -> API login (no browser), token written straight into a storage-state file
 * Toolshop keeps the JWT in localStorage under "auth-token". Tokens live 5 minutes,
 * so the setup project runs at the start of every test run.
 */
export const authFile = (role: string) => path.join('playwright', '.auth', `${role}.json`);

setup('customer - log in through the UI', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(users.customer.email, users.customer.password);
  // Why assert before saving: storageState must be saved only AFTER the app shows we are logged in;
  // too early and the file is saved without the token.
  await expect(new AccountPage(page).title).toHaveText('My account');
  // What: saves cookies + localStorage (Toolshop keeps the JWT in localStorage 'auth-token') to playwright/.auth/customer.json.
  // That folder is in .gitignore: anyone with the file is logged in as that user.
  await page.context().storageState({ path: authFile('customer') });
});

setup('admin - log in through the API (fast)', async ({ baseURL }) => {
  const apiURL = process.env.API_URL ?? 'https://api.practicesoftwaretesting.com';
  const ctx = await request.newContext();
  const token = await new ToolshopApi(ctx, apiURL).login(users.admin.email, users.admin.password);
  await ctx.dispose();

  // Why build the file by hand: an API login has no browser, so we write the same JSON shape storageState() would write.
  const state = {
    cookies: [],
    origins: [{ origin: new URL(baseURL!).origin, localStorage: [{ name: 'auth-token', value: token }] }],
  };
  fs.mkdirSync(path.dirname(authFile('admin')), { recursive: true });
  fs.writeFileSync(authFile('admin'), JSON.stringify(state, null, 2));
});
