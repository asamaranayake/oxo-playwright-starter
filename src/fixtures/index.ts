import { test as base, expect } from '@playwright/test';
import { ToolshopApi } from '../api/ToolshopApi';
import { LoginPage, AccountPage, ProductListPage, ProductDetailPage, CheckoutPage } from '../pages';

/**
 * Day 2 · Block 10:45 · Custom fixtures.
 * Tests ask for what they need ({ productList, checkout }) instead of building page objects by hand.
 */
type PageFixtures = {
  loginPage: LoginPage;
  accountPage: AccountPage;
  productList: ProductListPage;
  productDetail: ProductDetailPage;
  checkout: CheckoutPage;
  /** Anonymous API client (call api.login(...) to act as a user). */
  api: ToolshopApi;
};

type WorkerFixtures = {
  /** Worker-scoped: fetched once per worker, shared by every test in that worker. */
  apiURL: string;
  catalogue: { id: string; name: string; price: number }[];
};

export const test = base.extend<PageFixtures, WorkerFixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  productList: async ({ page }, use) => use(new ProductListPage(page)),
  productDetail: async ({ page }, use) => use(new ProductDetailPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
  api: async ({ request, apiURL }, use) => use(new ToolshopApi(request, apiURL)),

  apiURL: [process.env.API_URL ?? 'https://api.practicesoftwaretesting.com', { option: true, scope: 'worker' }],

  catalogue: [
    async ({ playwright, apiURL }, use) => {
      const api = await playwright.request.newContext({ baseURL: apiURL });
      const body = await (await api.get('/products?page=1')).json();
      await use(body.data.map((p: { id: string; name: string; price: number }) => ({ id: p.id, name: p.name, price: p.price })));
      await api.dispose();
    },
    { scope: 'worker' },
  ],
});

export { expect };
