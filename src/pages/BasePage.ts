import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/HeaderComponent';

/** Shared behaviour every page object inherits. */
// Why abstract: you never create a BasePage itself. Every page object extends it and gets
// the page, the shared header and goto() for free, so common code lives in exactly one place.
export abstract class BasePage {
  readonly header: HeaderComponent;

  constructor(protected readonly page: Page) {
    // What: every page has the nav bar, so every page object gets .header (composition, not copy-paste).
    this.header = new HeaderComponent(page);
  }

  /** Path this page lives at, relative to baseURL. */
  // Why: each child page MUST say where it lives; TypeScript refuses to compile a page without a path.
  protected abstract readonly path: string;

  async goto(): Promise<void> {
    // What: baseURL from playwright.config.ts + this page's path, e.g. https://practicesoftwaretesting.com/auth/login.
    await this.page.goto(this.path);
  }
}
