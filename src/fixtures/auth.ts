import { Page } from '@playwright/test';
import path from 'path';
import { test as pageTest } from './index';

/** Role fixtures: each gives a page that is already logged in as that role. */
type RoleFixtures = {
  customerPage: Page;
  adminPage: Page;
};

const authFile = (role: string) => path.join('playwright', '.auth', `${role}.json`);

// What: extends our page fixtures, so tests keep loginPage, api, catalogue... and gain customerPage / adminPage.
export const test = pageTest.extend<RoleFixtures>({
  customerPage: async ({ browser }, use) => {
    // Why: a NEW context started from the saved login state = a tab that is already logged in as the customer.
    // Each role gets its own context, so one test can even use adminPage and customerPage together.
    const context = await browser.newContext({ storageState: authFile('customer') });
    await use(await context.newPage());
    // Teardown: close the context we opened, after the test is done.
    await context.close();
  },
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: authFile('admin') });
    await use(await context.newPage());
    await context.close();
  },
});

export { expect } from '@playwright/test';
