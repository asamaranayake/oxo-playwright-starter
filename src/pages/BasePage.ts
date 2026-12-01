import { Page } from '@playwright/test';
import { HeaderComponent } from '../components/HeaderComponent';

/** Shared behaviour every page object inherits. */
export abstract class BasePage {
  readonly header: HeaderComponent;

  constructor(protected readonly page: Page) {
    this.header = new HeaderComponent(page);
  }

  /** Path this page lives at, relative to baseURL. */
  protected abstract readonly path: string;

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
