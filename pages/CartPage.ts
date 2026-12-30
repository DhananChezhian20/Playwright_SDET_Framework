import { Page } from '@playwright/test';

export class CartPage {
  private readonly cartItems;
  private readonly checkoutButton;

  constructor(private readonly page: Page) {
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async getCartItemNames(): Promise<string[]> {
    return this.cartItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
