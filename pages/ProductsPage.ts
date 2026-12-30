import { Page } from '@playwright/test';

export class ProductsPage {
  private readonly title;
  private readonly cartBadge;
  private readonly cartLink;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async expectOnProductsPage(): Promise<void> {
    await this.title.waitFor({ state: 'visible' });
  }

  async getTitle(): Promise<string> {
    return (await this.title.textContent())?.trim() ?? '';
  }

  async addBackpackToCart(): Promise<void> {
    await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  }

  async getCartBadgeCount(): Promise<string> {
    return (await this.cartBadge.textContent())?.trim() ?? '';
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
