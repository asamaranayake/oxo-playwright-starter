import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

// Why an interface: fillAddress() takes ONE typed object instead of six strings, and the data lives in src/data/addresses.ts.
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
    // What: the wizard has one 'Proceed to checkout' button per step: proceed-1 (cart), -2 (sign in), -3 (address).
    this.proceedFromCart = page.getByTestId('proceed-1');
    this.proceedFromSignIn = page.getByTestId('proceed-2');
    this.proceedFromAddress = page.getByTestId('proceed-3');
    this.paymentMethod = page.getByTestId('payment-method');
  }

  // Why return a number: the test can compare money with toBeCloseTo(expected, 2) and avoid rounding issues.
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
  // Why two levels: goToPayment() is the happy-path journey; fillAddress() stays public for address-validation tests.
  async goToPayment(address: Address): Promise<void> {
    await this.proceedFromCart.click();
    await this.proceedFromSignIn.click();
    await this.fillAddress(address);
    await this.proceedFromAddress.click();
  }
}
