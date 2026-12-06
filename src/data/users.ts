import 'dotenv/config';

/** Public demo accounts published by Toolshop. Override in .env if needed. */
// Why env with a default: these are Toolshop's PUBLIC demo accounts, so a default is fine here.
// In a real project credentials come ONLY from .env / CI secrets, never from code.
const password = process.env.DEMO_PASSWORD ?? 'welcome01';

export const users = {
  customer: { email: process.env.CUSTOMER_EMAIL ?? 'customer@practicesoftwaretesting.com', password },
  customer2: { email: process.env.CUSTOMER2_EMAIL ?? 'customer2@practicesoftwaretesting.com', password },
  admin: { email: process.env.ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com', password },
} as const;

// What: 'customer' | 'customer2' | 'admin', derived from the object, so it can never get out of sync.
export type Role = keyof typeof users;
