import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  protected readonly path = '/account';
  readonly title: Locator;

  constructor(page: Page) {
    super(page);
    // What: the <h1 data-test="page-title">My account</h1> heading. Tests use it as proof that login worked.
    this.title = page.getByTestId('page-title');
  }
}
