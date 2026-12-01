import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type SortOption = 'name,asc' | 'name,desc' | 'price,asc' | 'price,desc';

/** Home page: search, filters, sort, product grid, pagination. */
export class ProductListPage extends BasePage {
  protected readonly path = '/';
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly sort: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly nextPage: Locator;
  readonly noResults: Locator;

  constructor(page: Page) {
    super(page);
    this.searchBox = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.sort = page.getByTestId('sort');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.nextPage = page.getByTestId('pagination-next');
    this.noResults = page.getByTestId('no-results');
  }

  async search(term: string): Promise<void> {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async filterByCategory(name: string): Promise<void> {
    await this.page.getByLabel(name, { exact: true }).check();
  }

  /** Selects a sort option and waits for the sorted API response. */
  async sortBy(option: SortOption): Promise<void> {
    const response = this.page.waitForResponse((r) => r.url().includes(`sort=${option}`) && r.ok());
    await this.sort.selectOption(option);
    await response;
  }

  async openProduct(name: string): Promise<void> {
    await this.page.getByRole('heading', { name, exact: true }).click();
  }

  async prices(): Promise<number[]> {
    const texts = await this.productPrices.allInnerTexts();
    return texts.map((t) => Number(t.replace(/[^0-9.]/g, '')));
  }
}
