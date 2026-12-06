import { defineConfig, devices } from '@playwright/test';
// Why: loads .env into process.env, so BASE_URL / API_URL can change without editing code.
import 'dotenv/config';

/**
 * OXO Tech starter config.
 * baseURL comes from .env so switching to a local Toolshop (Docker) is one line.
 */
export default defineConfig({
  testDir: './tests',
  // What: tests inside one file also run in parallel, not just separate files.
  // Why: faster runs, and it forces every test to be independent (no shared state between tests).
  fullyParallel: true,
  // Why: a forgotten test.only would silently skip the rest of the suite. In CI that fails the run instead.
  forbidOnly: !!process.env.CI,
  // Why: locally you want to SEE a flaky test (0 retries). In CI one or two retries absorb network noise;
  // a test that only passes on retry is reported as 'flaky' and should still be fixed.
  retries: process.env.CI ? 2 : 0,
  // Why: CI machines are small; 2 workers avoids timeouts. Locally Playwright uses half your CPU cores.
  workers: process.env.CI ? 2 : undefined,
  // Locally: list + HTML. In CI: blob (for merging shards) + GitHub annotations.
  reporter: process.env.CI ? [['blob'], ['github']] : [['list'], ['html', { open: 'never' }]],
  use: {
    // What: page.goto('/') and page.goto('/auth/login') are resolved against this URL.
    baseURL: process.env.BASE_URL ?? 'https://practicesoftwaretesting.com',
    testIdAttribute: 'data-test', // Toolshop uses data-test="..." instead of data-testid
    // Why: a trace (timeline, DOM snapshots, network) is recorded only when a test is retried,
    // so passing runs stay fast but every flaky failure comes with full evidence. Open it with npx playwright show-trace.
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    // Logs in once per run and saves playwright/.auth/<role>.json (see tests/auth.setup.ts)
    // What: a project that only runs tests/auth.setup.ts. It logs in once and saves playwright/.auth/<role>.json.
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      // Why: this project waits for 'setup' to pass first, so every test starts with a fresh login token
      // (Toolshop tokens expire after 5 minutes, so we log in at the start of every run).
      dependencies: ['setup'],
    },
    // Cross-browser + mobile. `npm test` runs chromium only; `npm run test:all` runs everything.
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-chrome',
      // What: emulates a phone (viewport, user agent, touch). Same tests, different device.
      use: { ...devices['Pixel 7'] },
      testMatch: /02-fixtures/, // the product grid layout differs on mobile - keep it to one file
    },
  ],
});
