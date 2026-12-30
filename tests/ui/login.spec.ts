import { test, expect } from '../../fixtures/test';
import { credentials } from '../../test-data/credentials';

test.describe('SauceDemo login scenarios', () => {
  test('logs in successfully with standard_user', async ({ loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
    await productsPage.expectOnProductsPage();
    await expect(await productsPage.getTitle()).toBe('Products');
  });

  test('rejects an invalid username', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.invalidUsername.username, credentials.invalidUsername.password);
    await expect(await loginPage.getErrorMessage()).toContain('Username and password do not match');
  });

  test('rejects an invalid password', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.invalidPassword.username, credentials.invalidPassword.password);
    await expect(await loginPage.getErrorMessage()).toContain('Username and password do not match');
  });

  test('requires username and password', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('', '');
    await expect(await loginPage.getErrorMessage()).toContain('Username is required');
  });

  test('rejects the locked-out user', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.lockedOutUser.username, credentials.lockedOutUser.password);
    await expect(await loginPage.getErrorMessage()).toContain('this user has been locked out');
  });

  test('navigates successfully to the products page', async ({ loginPage, productsPage }) => {
    await loginPage.open();
    await loginPage.login(credentials.standardUser.username, credentials.standardUser.password);
    await productsPage.expectOnProductsPage();
    await expect(await productsPage.getTitle()).toBe('Products');
  });
});
