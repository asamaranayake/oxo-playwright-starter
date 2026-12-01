import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface Address {
  country: string; // ISO code, e.g. 'NL'
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
}

/** Cart + the 4-step checkout wizard (cart -> sign in -> address -> payment). */
export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout';
  readonly itemTitles: Locator;
  readonly linePrices: Locator;
  readonly total: Locator;
  readonly proceedFromCart: Locator;
  readonly proceedFromSignIn: Locator;
  readonly proceedFromAddress: Locator;
  readonly paymentMethod: Locator;

  constructor(page: Page) {
    super(page);
    this.itemTitles = page.getByTestId('product-title');
    this.linePrices = page.getByTestId('line-price');
    this.total = page.getByTestId('cart-total');
    this.proceedFromCart = page.getByTestId('proceed-1');
    this.proceedFromSignIn = page.getByTestId('proceed-2');
    this.proceedFromAddress = page.getByTestId('proceed-3');
    this.paymentMethod = page.getByTestId('payment-method');
  }

  async totalAmount(): Promise<number> {
    return Number((await this.total.innerText()).replace(/[^0-9.]/g, ''));
  }

  async fillAddress(a: Address): Promise<void> {
    await this.page.getByTestId('country').selectOption(a.country);
    await this.page.getByTestId('postal_code').fill(a.postalCode);
    await this.page.getByTestId('house_number').fill(a.houseNumber);
    await this.page.getByTestId('street').fill(a.street);
    await this.page.getByTestId('city').fill(a.city);
    await this.page.getByTestId('state').fill(a.state);
  }

  /** Logged-in flow: cart -> (already signed in) -> address -> payment step. */
  async goToPayment(address: Address): Promise<void> {
    await this.proceedFromCart.click();
    await this.proceedFromSignIn.click();
    await this.fillAddress(address);
    await this.proceedFromAddress.click();
  }
}
