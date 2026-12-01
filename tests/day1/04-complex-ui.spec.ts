import { test, expect } from '@playwright/test';

/**
 * Day 1 · Block 13:00 · Station rotation on The Internet (8 min per station).
 */
const heroku = process.env.HEROKU_URL ?? 'https://the-internet.herokuapp.com';

test.describe('Station rotation', () => {
  test.fixme('Station 1 - iframes (/iframe) with frameLocator', async ({ page }) => {});
  test.fixme('Station 2 - JS dialogs (/javascript_alerts): accept, dismiss, prompt', async ({ page }) => {});
  test.fixme('Station 3 - new tab (/windows) with waitForEvent("popup")', async ({ page }) => {});
  test.fixme('Station 4 - file upload (/upload) with setInputFiles', async ({ page }) => {});
  test.fixme('Station 5 - hover (/hovers) and key presses (/key_presses)', async ({ page }) => {});
});
