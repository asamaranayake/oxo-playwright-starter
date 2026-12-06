import { defineConfig, devices } from '@playwright/test';
import base from '../playwright.config';

/** Config for the "Spot the flake" exercise only:  npm run test:flaky */
export default defineConfig({
  // Why spread base: reuse every setting of the main config, then override only what this exercise needs.
  ...base,
  testDir: '.',
  // Why 0: retries would hide the flakiness we want participants to spot.
  retries: 0,
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
