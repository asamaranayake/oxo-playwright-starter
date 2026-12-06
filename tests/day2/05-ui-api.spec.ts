import { test, expect } from '../../src/fixtures';
import { users } from '../../src/data/users';
import { brandData } from '../../src/data/factories';

/**
 * Day 2 · Block 13:50 · UI + API integration.
 * Pattern: arrange with the API (fast, reliable) -> verify in the UI -> clean up with the API.
 */
test('cart built through the API shows up in the UI checkout', async ({ page, api, catalogue, checkout }) => {
  const [first, second] = catalogue;

  // Arrange via API
  // Why arrange via API: building the cart through the UI would take many clicks and could fail for unrelated reasons.
  const cartId = await api.createCart();
  await api.addToCart(cartId, first.id, 1);
  await api.addToCart(cartId, second.id, 2);

  // Point the browser at that cart (Toolshop stores the cart id in localStorage)
  // What: runs in the browser BEFORE any page script, so Toolshop finds our cart id in localStorage and shows that cart.
  await page.addInitScript((id) => window.localStorage.setItem('cart_id', id), cartId);

  try {
    // Verify in UI
    await checkout.goto();
    await expect(checkout.itemTitles).toHaveCount(2);
    await expect(checkout.itemTitles).toContainText([first.name, second.name]);
    expect(await checkout.totalAmount()).toBeCloseTo(first.price + second.price * 2, 2);
  } finally {
    // Clean up through the API in finally, even when the UI assertions fail.
    await api.deleteCart(cartId);
  }
});

test('brand created by an admin via API appears in the shop filters', async ({ api, productList }, testInfo) => {
  await api.login(users.admin.email, users.admin.password);
  // What: a unique brand name for this test (see src/data/factories.ts), so parallel runs never collide.
  const brand = brandData(testInfo);
  const { id } = await (await api.createBrand(brand.name, brand.slug)).json();

  try {
    await productList.goto();
    await expect(productList.page.getByLabel(brand.name)).toBeVisible();
  } finally {
    await api.deleteBrand(id);
  }
});
