import { Page } from '@playwright/test';

export class CheckoutPage {
  private readonly firstName;
  private readonly lastName;
  private readonly postalCode;
  private readonly continueButton;
  private readonly finishButton;
  private readonly overviewItems;
  private readonly itemTotal;
  private readonly tax;
  private readonly total;
  private readonly confirmationHeader;

  constructor(private readonly page: Page) {
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.overviewItems = page.locator('[data-test="inventory-item"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.confirmationHeader = page.locator('[data-test="complete-header"]');
  }

  async enterCustomerDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  async getOverviewItemNames(): Promise<string[]> {
    return this.overviewItems.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async getOrderDetails(): Promise<{ itemTotal: string; tax: string; total: string }> {
    return {
      itemTotal: (await this.itemTotal.textContent())?.trim() ?? '',
      tax: (await this.tax.textContent())?.trim() ?? '',
      total: (await this.total.textContent())?.trim() ?? '',
    };
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async getConfirmationMessage(): Promise<string> {
    return (await this.confirmationHeader.textContent())?.trim() ?? '';
  }
}
