import { test, expect } from '../../src/fixtures';
import { Page, Product } from '../../src/api/ToolshopApi';
import { users } from '../../src/data/users';

/**
 * Day 2 · Block 13:00 · API testing with `request`.
 * Pairs own one describe block each, then share results.
 * Shared public API: only assert on data you created, or on stable shapes and seed products.
 */
test.describe('GET /products', () => {
  test('returns a paginated list with the expected shape', async ({ api }) => {
    const res = await api.products({ page: 1 });
    // Why toBeOK(): passes for any 2xx and prints the response body when it fails (a bare status check does not).
    expect(res).toBeOK();
    const body: Page<Product> = await res.json();

    expect(body.current_page).toBe(1);
    expect(body.per_page).toBe(9);
    expect(body.data).toHaveLength(9);
    for (const p of body.data) {
      // Why toMatchObject: checks only the fields we list; extra fields Toolshop adds later do not break the test.
      expect(p).toMatchObject({
        id: expect.any(String),
        name: expect.any(String),
        price: expect.any(Number),
        category: expect.objectContaining({ name: expect.any(String) }),
      });
    }
  });

  test('sorts by price ascending', async ({ api }) => {
    const body: Page<Product> = await (await api.products({ sort: 'price,asc' })).json();
    const prices = body.data.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('search finds pliers', async ({ api }) => {
    const body: Page<Product> = await (await api.search('pliers')).json();
    expect(body.data.map((p) => p.name)).toContain('Combination Pliers');
  });

  // Why test the unhappy path: an API that never says 404 is as broken as one that never says 200.
  test('unknown product returns 404', async ({ api }) => {
    const res = await api.product('does-not-exist');
    expect(res.status()).toBe(404);
  });
});

test.describe('Auth headers', () => {
  test('GET /users/me without a token is 401', async ({ api }) => {
    // Why: proves /users/me is protected. Without a token the API must refuse.
    expect((await api.me()).status()).toBe(401);
  });

  test('GET /users/me with a token returns the user', async ({ api }) => {
    await api.login(users.customer2.email, users.customer2.password);
    const res = await api.me();
    expect(res).toBeOK();
    expect((await res.json()).email).toBe(users.customer2.email);
  });
});

test.describe('POST / PUT / DELETE /brands (admin)', () => {
  test('full CRUD lifecycle on a brand we own', async ({ api }) => {
    await api.login(users.admin.email, users.admin.password);
    // Why unique: the public API rejects a duplicate slug (422). Worker index + time keeps parallel runs apart.
    const slug = `oxo-${test.info().workerIndex}-${Date.now()}`; // unique -> parallel-safe

    // POST
    const created = await api.createBrand('OXO Training Brand', slug);
    expect(created.status()).toBe(201);
    const { id } = await created.json();

    try {
      // PUT
      const updated = await api.updateBrand(id, 'OXO Training Brand (edited)', slug);
      expect(updated).toBeOK();
      expect(await updated.json()).toEqual({ success: true });

      // GET
      expect(await (await api.brand(id)).json()).toMatchObject({ id, name: 'OXO Training Brand (edited)' });
    // Why finally: the DELETE runs even if an assertion above failed, so we never leave junk brands on the shared site.
    } finally {
      // DELETE - always clean up, even if an assertion above failed
      expect((await api.deleteBrand(id)).status()).toBe(204);
    }
    expect((await api.brand(id)).status()).toBe(404);
  });
});

test.describe('Carts', () => {
  // What: arrange -> act -> read back -> clean up, all through the API (no browser, milliseconds).
  test('create a cart, add an item, read it back, delete it', async ({ api, catalogue }) => {
    const product = catalogue[0];
    const cartId = await api.createCart();

    expect(await api.addToCart(cartId, product.id, 2)).toBeOK();
    const cart = await (await api.cart(cartId)).json();
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0]).toMatchObject({ product_id: product.id, quantity: 2 });

    expect((await api.deleteCart(cartId)).status()).toBe(204);
  });
});
