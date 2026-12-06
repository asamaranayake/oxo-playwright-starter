import { test, expect } from '../../src/fixtures';
import fs from 'fs';
import path from 'path';

/**
 * Day 2 · Block 14:45 · Network interception & mocking.
 * Chaos challenge: make the product page show an error/empty state WITHOUT touching the backend.
 */
// Why a predicate: it matches ONLY the API call api.../products, not the /products page or product images.
// A glob like '**/products' would miss '/products?page=1' (a glob does not match the query string).
const isProductList = (url: URL) => url.hostname.startsWith('api.') && url.pathname === '/products';
// When running against a local Toolshop, the API host is different - adjust the predicate above.

// What: route.fulfill answers the request ourselves; the real API is never called.
// Why keep the real JSON shape (only data emptied): a wrong shape tests a crash users would never see.
test('empty state - API returns no products', async ({ page, productList }) => {
  await page.route(isProductList, (route) =>
    route.fulfill({
      json: { current_page: 1, data: [], from: null, last_page: 1, per_page: 9, to: null, total: 0 },
    }),
  );
  await productList.goto();
  await expect(productList.productNames).toHaveCount(0);
  await expect.soft(productList.noResults).toBeVisible(); // GUESS: check what Toolshop shows for an empty list
});

test('server error - API returns 500', async ({ page, productList }) => {
  // What: simulates the server failing. Discuss: what SHOULD the user see in this case?
  await page.route(isProductList, (route) => route.fulfill({ status: 500, json: { message: 'Server Error' } }));
  await productList.goto();
  await expect(productList.productNames).toHaveCount(0);
  await page.screenshot({ path: test.info().outputPath('error-state.png') }); // discuss: what SHOULD the user see?
});

test('modify a real response - rename and reprice the first product', async ({ page, productList }) => {
  await page.route(isProductList, async (route) => {
    // Why route.fetch: get the REAL response, change one field, keep everything else real.
    const response = await route.fetch(); // real call
    const body = await response.json();
    body.data[0].name = 'OXO Special Edition';
    body.data[0].price = 0.99;
    await route.fulfill({ response, json: body });
  });
  await productList.goto();
  await expect(productList.productNames.first()).toHaveText('OXO Special Edition');
  await expect(productList.productPrices.first()).toContainText('0.99');
});

test('slow network - the page still loads (no sleeps in the test)', async ({ page, productList }) => {
  await page.route(isProductList, async (route) => {
    // Why a delay is OK here: the sleep is inside the fake network, not in the test. The test just waits for the result.
    await new Promise((r) => setTimeout(r, 3_000)); // delay inside the MOCK is fine
    await route.continue();
  });
  await productList.goto();
  await expect(productList.productNames.first()).toBeVisible({ timeout: 10_000 });
});

test('block images to speed tests up', async ({ page, productList }) => {
  // Why block images: faster, quieter runs when the test only checks text. route.abort() fails those requests.
  await page.route(/\.(png|jpe?g|avif|webp|svg)$/, (route) => route.abort());
  await productList.goto();
  await expect(productList.productNames).toHaveCount(9);
});

test('HAR record & replay', async ({ page, productList }) => {
  const har = path.join(__dirname, '..', '..', 'hars', 'products.har');
  // First run records from the real API; later runs replay offline. Delete the file to re-record.
  // What: HAR = a recording of network traffic. First run records it (update: true), later runs replay it offline.
  await page.routeFromHAR(har, { url: /api\..*\/products/, update: !fs.existsSync(har), updateContent: 'embed' });
  await productList.goto();
  await expect(productList.productNames).toHaveCount(9);
});
