import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  protected readonly path = '/product';
  readonly name: Locator;
  readonly unitPrice: Locator;
  readonly quantity: Locator;
  readonly increaseQuantity: Locator;
  readonly addToCartButton: Locator;
  readonly addToFavorites: Locator;
  readonly toast: Locator;

  constructor(page: Page) {
    super(page);
    this.name = page.getByTestId('product-name');
    this.unitPrice = page.getByTestId('unit-price');
    this.quantity = page.getByTestId('quantity');
    this.increaseQuantity = page.getByTestId('increase-quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.addToFavorites = page.getByTestId('add-to-favorites');
    this.toast = page.getByRole('alert');
  }

  async gotoProduct(id: string): Promise<void> {
    await this.page.goto(`/product/${id}`);
  }

  async price(): Promise<number> {
    return Number(await this.unitPrice.innerText());
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
