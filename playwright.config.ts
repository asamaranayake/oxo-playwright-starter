import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

/**
 * OXO Tech starter config.
 * baseURL comes from .env so switching to a local Toolshop (Docker) is one line.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL ?? 'https://practicesoftwaretesting.com',
    testIdAttribute: 'data-test', // Toolshop uses data-test="..." instead of data-testid
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Cross-browser + mobile. `npm test` runs chromium only; `npm run test:all` runs everything.
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
      testMatch: /02-fixtures/, // the product grid layout differs on mobile - keep it to one file
    },
  ],
});
