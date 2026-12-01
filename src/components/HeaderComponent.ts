import { Locator, Page } from '@playwright/test';

/** The navigation bar that appears on every Toolshop page. */
export class HeaderComponent {
  readonly home: Locator;
  readonly signIn: Locator;
  readonly userMenu: Locator;
  readonly signOut: Locator;
  readonly cart: Locator;
  readonly cartQuantity: Locator;

  constructor(page: Page) {
    this.home = page.getByTestId('nav-home');
    this.signIn = page.getByTestId('nav-sign-in');
    this.userMenu = page.getByTestId('nav-menu');
    this.signOut = page.getByTestId('nav-sign-out');
    this.cart = page.getByTestId('nav-cart');
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

  async openCart(): Promise<void> {
    await this.cart.click();
  }

  async goHome(): Promise<void> {
    await this.home.click();
  }

  async signOutUser(): Promise<void> {
    await this.userMenu.click();
    await this.signOut.click();
  }
}
