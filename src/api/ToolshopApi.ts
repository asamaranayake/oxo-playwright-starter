import { APIRequestContext, expect } from '@playwright/test';

/** Thin, typed wrapper around the Toolshop REST API (https://api.practicesoftwaretesting.com). */
export class ToolshopApi {
  private token?: string;

  constructor(private readonly request: APIRequestContext, readonly baseURL: string) {}

  private url(path: string): string {
    return `${this.baseURL}${path}`;
  }

  private get authHeaders(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  /** POST /users/login -> JWT. Note: Toolshop tokens expire after 300 seconds. */
  async login(email: string, password: string): Promise<string> {
    const res = await this.request.post(this.url('/users/login'), { data: { email, password } });
    expect(res, `login failed for ${email}`).toBeOK();
    this.token = (await res.json()).access_token as string;
    return this.token;
  }

  async me() {
    return this.request.get(this.url('/users/me'), { headers: this.authHeaders });
  }
}
