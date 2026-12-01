import { defineConfig, devices } from '@playwright/test';
import base from '../playwright.config';

/** Config for the "Spot the flake" exercise only:  npm run test:flaky */
export default defineConfig({
  ...base,
  testDir: '.',
  retries: 0,
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
