import { test, expect } from '../../src/fixtures';

/**
 * Day 2 · Block 10:45 · Fixtures & config.
 * No `new XxxPage(page)` in the test body - fixtures hand us ready-made page objects.
 */
test('search with the productList fixture', async ({ productList }) => {
  await productList.goto();
  await productList.search('pliers');
  await expect(productList.productNames.first()).toContainText(/pliers/i);
});

test('worker-scoped catalogue drives the UI check', async ({ catalogue, productDetail }) => {
  const product = catalogue[0];
  await productDetail.gotoProduct(product.id);
  await expect(productDetail.name).toHaveText(product.name);
  expect(await productDetail.price()).toBe(product.price);
});

test('runs on every project - check the project name in the report', async ({ productList }, testInfo) => {
  await productList.goto();
  await expect(productList.productNames.first()).toBeVisible();
  testInfo.annotations.push({ type: 'project', description: testInfo.project.name });
});
