import { APIRequestContext, APIResponse, expect } from '@playwright/test';

// Why interfaces: autocomplete and compile-time checks on response data. They check NOTHING at runtime,
// so tests still assert the shape (toMatchObject + expect.any).
export interface Product {
  id: string;
  name: string;
  price: number;
  in_stock: boolean;
  category: { id: string; name: string; slug: string };
  brand: { id: string; name: string };
}

export interface Page<T> {
  current_page: number;
  data: T[];
  last_page: number;
  per_page: number;
  total: number;
}

/** Thin, typed wrapper around the Toolshop REST API (https://api.practicesoftwaretesting.com). */
// What: an API helper = 'page object for the API'. URLs, headers and JSON shapes live here,
// so tests read api.createCart() instead of raw POST calls.
export class ToolshopApi {
  private token?: string;

  constructor(private readonly request: APIRequestContext, readonly baseURL: string) {}

  // Why full URLs: the shop (practicesoftwaretesting.com) and the API (api.practicesoftwaretesting.com) are
  // different hosts. The request fixture's baseURL is the SHOP, so API calls must use the API base URL.
  private url(path: string): string {
    return `${this.baseURL}${path}`;
  }

  // What: Accept JSON always, plus 'Authorization: Bearer <token>' once login() has run.
  private get headers(): Record<string, string> {
    return { Accept: 'application/json', ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}) };
  }

  // ---- auth ------------------------------------------------------------
  /** POST /users/login -> JWT. Note: Toolshop tokens expire after 300 seconds. */
  // What: POST /users/login returns { access_token }. We keep it for later calls and also return it
  // (auth.setup.ts writes it into a storage-state file). Toolshop tokens expire after 300 seconds.
  async login(email: string, password: string): Promise<string> {
    const res = await this.request.post(this.url('/users/login'), { data: { email, password } });
    expect(res, `login failed for ${email}`).toBeOK();
    this.token = (await res.json()).access_token as string;
    return this.token;
  }

  me(): Promise<APIResponse> {
    return this.request.get(this.url('/users/me'), { headers: this.headers });
  }

  // ---- products --------------------------------------------------------
  products(params: Record<string, string | number> = {}): Promise<APIResponse> {
    return this.request.get(this.url('/products'), { params, headers: this.headers });
  }

  product(id: string): Promise<APIResponse> {
    return this.request.get(this.url(`/products/${id}`), { headers: this.headers });
  }

  search(q: string): Promise<APIResponse> {
    return this.request.get(this.url('/products/search'), { params: { q }, headers: this.headers });
  }

  // ---- brands (admin) --------------------------------------------------
  // Note: the API is PUBLIC and shared. Use unique slugs (see src/data/factories.ts) and always delete what you create.
  createBrand(name: string, slug: string): Promise<APIResponse> {
    return this.request.post(this.url('/brands'), { data: { name, slug }, headers: this.headers });
  }

  // Note: Toolshop answers PUT with { success: true } only, so tests GET the brand back to prove the change.
  updateBrand(id: string, name: string, slug: string): Promise<APIResponse> {
    return this.request.put(this.url(`/brands/${id}`), { data: { name, slug }, headers: this.headers });
  }

  brand(id: string): Promise<APIResponse> {
    return this.request.get(this.url(`/brands/${id}`), { headers: this.headers });
  }

  deleteBrand(id: string): Promise<APIResponse> {
    return this.request.delete(this.url(`/brands/${id}`), { headers: this.headers });
  }

  // ---- carts (anonymous, so every test gets its own) -------------------
  // Why anonymous carts: every test creates its own cart, so parallel tests never share one.
  async createCart(): Promise<string> {
    const res = await this.request.post(this.url('/carts'), { headers: this.headers });
    expect(res.status()).toBe(201);
    return (await res.json()).id as string;
  }

  // What: POST /carts/{id} with { product_id, quantity } adds one line to that cart.
  addToCart(cartId: string, productId: string, quantity = 1): Promise<APIResponse> {
    return this.request.post(this.url(`/carts/${cartId}`), {
      data: { product_id: productId, quantity },
      headers: this.headers,
    });
  }

  cart(cartId: string): Promise<APIResponse> {
    return this.request.get(this.url(`/carts/${cartId}`), { headers: this.headers });
  }

  deleteCart(cartId: string): Promise<APIResponse> {
    return this.request.delete(this.url(`/carts/${cartId}`), { headers: this.headers });
  }
}
