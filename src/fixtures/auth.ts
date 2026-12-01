import { Page } from '@playwright/test';
import path from 'path';
import { test as pageTest } from './index';

/** Role fixtures: each gives a page that is already logged in as that role. */
type RoleFixtures = {
  customerPage: Page;
  adminPage: Page;
};

const authFile = (role: string) => path.join('playwright', '.auth', `${role}.json`);

export const test = pageTest.extend<RoleFixtures>({
  customerPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: authFile('customer') });
    await use(await context.newPage());
    await context.close();
  },
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: authFile('admin') });
    await use(await context.newPage());
    await context.close();
  },
});

export { expect } from '@playwright/test';
