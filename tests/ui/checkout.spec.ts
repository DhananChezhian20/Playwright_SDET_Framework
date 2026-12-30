import { test, expect } from '../../fixtures/test';
import { credentials } from '../../test-data/credentials';
import { checkoutDetails } from '../../utils/testData';

test('completes checkout with exactly one selected product', async ({
  loginPage,
  productsPage,
  cartPage,
  checkoutPage,
}) => {
  await loginPage.open();
  await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
  await productsPage.expectOnProductsPage();

  await productsPage.addBackpackToCart();
  await expect(await productsPage.getCartBadgeCount()).toBe('1');

  await productsPage.openCart();
  await expect(await cartPage.getCartItemNames()).toEqual(['Sauce Labs Backpack']);
  await cartPage.checkout();

  const customer = checkoutDetails();
  await checkoutPage.enterCustomerDetails(customer.firstName, customer.lastName, customer.postalCode);
  await checkoutPage.continueToOverview();

  await expect(await checkoutPage.getOverviewItemNames()).toEqual(['Sauce Labs Backpack']);
  const orderDetails = await checkoutPage.getOrderDetails();
  await expect(orderDetails.itemTotal).toBe('Item total: $29.99');
  await expect(orderDetails.tax).toBe('Tax: $2.40');
  await expect(orderDetails.total).toBe('Total: $32.39');

  await checkoutPage.finishOrder();
  await expect(await checkoutPage.getConfirmationMessage()).toBe('Thank you for your order!');
});
