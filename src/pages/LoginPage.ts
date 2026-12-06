import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // What: used by BasePage.goto() -> opens the login page.
  protected readonly path = '/auth/login';
  // Why readonly + public: tests can assert on these locators (e.g. loginPage.error), but cannot re-point them.
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(page: Page) {
    super(page);
    // Why in the constructor: a locator is a lazy recipe, so creating it here touches nothing in the browser.
    // If Toolshop renames data-test="email", this is the ONE line to fix for every test.
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.submit = page.getByTestId('login-submit');
    this.error = page.getByTestId('login-error');
  }

  // Why a method: tests say WHAT the user does (login), not HOW (fill, fill, click).
  // No assertion here on purpose: our house style is that tests assert, page objects act.
  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
