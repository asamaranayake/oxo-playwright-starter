import 'dotenv/config';

/** Public demo accounts published by Toolshop. Override in .env if needed. */
const password = process.env.DEMO_PASSWORD ?? 'welcome01';

export const users = {
  customer: { email: process.env.CUSTOMER_EMAIL ?? 'customer@practicesoftwaretesting.com', password },
  customer2: { email: process.env.CUSTOMER2_EMAIL ?? 'customer2@practicesoftwaretesting.com', password },
  admin: { email: process.env.ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com', password },
} as const;

export type Role = keyof typeof users;
