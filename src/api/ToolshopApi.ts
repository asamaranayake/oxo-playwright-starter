import { APIRequestContext, APIResponse, expect } from '@playwright/test';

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
export class ToolshopApi {
  private token?: string;

  constructor(private readonly request: APIRequestContext, readonly baseURL: string) {}

  private url(path: string): string {
    return `${this.baseURL}${path}`;
  }

  private get headers(): Record<string, string> {
    return { Accept: 'application/json', ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}) };
  }

  // ---- auth ------------------------------------------------------------
  /** POST /users/login -> JWT. Note: Toolshop tokens expire after 300 seconds. */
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
  createBrand(name: string, slug: string): Promise<APIResponse> {
    return this.request.post(this.url('/brands'), { data: { name, slug }, headers: this.headers });
  }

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
  async createCart(): Promise<string> {
    const res = await this.request.post(this.url('/carts'), { headers: this.headers });
    expect(res.status()).toBe(201);
    return (await res.json()).id as string;
  }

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
