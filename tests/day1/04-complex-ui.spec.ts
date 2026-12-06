import { test, expect } from '@playwright/test';
import path from 'path';

/**
 * Day 1 · Block 13:00 · Complex UI interactions - station rotation on The Internet.
 * One describe per station, 8 minutes each.
 */
const heroku = process.env.HEROKU_URL ?? 'https://the-internet.herokuapp.com';

test.describe('Station rotation', () => {
  test('Station 1 - iframes with frameLocator', async ({ page }) => {
    await page.goto(`${heroku}/iframe`);
    // Why frameLocator: elements inside an iframe live in another document; page.locator() cannot see them.
    const editor = page.frameLocator('#mce_0_ifr').locator('body');
    await expect(editor).toBeVisible();
    // TinyMCE on this page is read-only, so we only read from the frame
    await expect(editor).toContainText(/content/i);
  });

  test('Station 2 - JS dialogs (alert, confirm, prompt)', async ({ page }) => {
    await page.goto(`${heroku}/javascript_alerts`);

    // Why BEFORE the click: Playwright auto-dismisses dialogs. Register the handler first, then trigger the dialog.
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

    page.once('dialog', (d) => d.dismiss());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

    page.once('dialog', (d) => d.accept('OXO Tech'));
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: OXO Tech');
  });

  test('Station 3 - new tab / popup', async ({ page }) => {
    await page.goto(`${heroku}/windows`);
    // Why start waiting first: the popup can open before an await placed after the click would start listening.
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Click Here' }).click();
    const popup = await popupPromise;
    await expect(popup.getByRole('heading')).toHaveText('New Window');
  });

  test('Station 4 - file upload', async ({ page }) => {
    await page.goto(`${heroku}/upload`);
    await page.locator('#file-upload').setInputFiles(path.join(__dirname, '..', '..', 'package.json'));
    await page.getByRole('button', { name: 'Upload' }).click();
    await expect(page.locator('#uploaded-files')).toHaveText('package.json');
  });

  test('Station 5 - hover and key presses', async ({ page }) => {
    await page.goto(`${heroku}/hovers`);
    await page.locator('.figure').first().hover();
    await expect(page.getByText('name: user1')).toBeVisible();

    await page.goto(`${heroku}/key_presses`);
    await page.locator('#target').press('Enter');
    await expect(page.locator('#result')).toHaveText('You entered: ENTER');
  });

  test('Bonus - file download', async ({ page }) => {
    await page.goto(`${heroku}/download`);
    // Same pattern: listen for the download, then click, then await the promise.
    const downloadPromise = page.waitForEvent('download');
    await page.locator('.example a').first().click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).not.toBe('');
  });
});
