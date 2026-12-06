import { test as base, expect } from '@playwright/test';
import { ToolshopApi } from '../api/ToolshopApi';
import { LoginPage, AccountPage, ProductListPage, ProductDetailPage, CheckoutPage } from '../pages';

/**
 * Day 2 · Block 10:45 · Custom fixtures.
 * Tests ask for what they need ({ productList, checkout }) instead of building page objects by hand.
 */
// What: the TYPES of our fixtures. This is what gives autocomplete for async ({ productList }) => in every test.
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

// What: our own 'test' with extra fixtures. Tests import { test } from this file instead of @playwright/test.
// Why: tests ask for what they need by name; no 'new XxxPage(page)' lines in test bodies.
export const test = base.extend<PageFixtures, WorkerFixtures>({
  // How a fixture works: code before use() = setup, use(value) hands the value to the test,
  // code after use() = teardown. Fixtures are lazy: a test that does not ask for loginPage never builds one.
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  accountPage: async ({ page }, use) => use(new AccountPage(page)),
  productList: async ({ page }, use) => use(new ProductListPage(page)),
  productDetail: async ({ page }, use) => use(new ProductDetailPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
  // What: fixtures can use other fixtures. 'request' (built-in) + 'apiURL' (ours) -> a ready ToolshopApi client.
  api: async ({ request, apiURL }, use) => use(new ToolshopApi(request, apiURL)),

  // What: an OPTION fixture (option: true). The config or test.use({ apiURL }) can override it, e.g. for a local Toolshop.
  // Why worker scope: the value never changes during a run.
  apiURL: [process.env.API_URL ?? 'https://api.practicesoftwaretesting.com', { option: true, scope: 'worker' }],

  // Why worker scope: product data is fetched ONCE per worker and shared by all its tests (fast, read-only).
  // Never put data a test can change in a worker fixture, or tests start depending on each other.
  catalogue: [
    async ({ playwright, apiURL }, use) => {
      const api = await playwright.request.newContext({ baseURL: apiURL });
      const body = await (await api.get('/products?page=1')).json();
      await use(body.data.map((p: { id: string; name: string; price: number }) => ({ id: p.id, name: p.name, price: p.price })));
      // Teardown: runs after the LAST test in this worker has finished.
      await api.dispose();
    },
    { scope: 'worker' },
  ],
});

export { expect };
