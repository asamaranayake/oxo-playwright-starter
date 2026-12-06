import { Locator, Page } from '@playwright/test';

/** The navigation bar that appears on every Toolshop page. */
// What: a component, not a page. It has no URL; it models the nav bar that appears on EVERY Toolshop page.
// Why: written once, reused by every page object through BasePage.header.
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
    // Note: the cart badge only appears once the cart has an item. Assert it with toHaveText, which waits for it.
    this.cartQuantity = page.getByTestId('cart-quantity');
  }

  async openCart(): Promise<void> {
    await this.cart.click();
  }

  async goHome(): Promise<void> {
    await this.home.click();
  }

  // Why two clicks: 'Sign out' sits inside the user menu, so the menu must be opened first.
  async signOutUser(): Promise<void> {
    await this.userMenu.click();
    await this.signOut.click();
  }
}
