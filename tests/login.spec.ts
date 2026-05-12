import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import users from '../test-data/users.json';

test.describe('Login Page', () => {
  let loginPage: LoginPage;
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async () => {
    await loginPage.login(users.validUser.username, users.validUser.password);

    const flashMessage = await homePage.getFlashMessage();
    expect(flashMessage).toContain('You logged into a secure area!');
    expect(await homePage.isLogoutButtonVisible()).toBeTruthy();
  });

  test('should show error with invalid credentials', async () => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);

    expect(await loginPage.isErrorVisible()).toBeTruthy();
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Your username is invalid!');
  });

  test('should show error with empty credentials', async () => {
    await loginPage.login('', '');

    expect(await loginPage.isErrorVisible()).toBeTruthy();
  });

  test('should logout successfully after login', async () => {
    await loginPage.login(users.validUser.username, users.validUser.password);
    await homePage.logout();

    const flashMessage = await loginPage.getErrorMessage();
    expect(flashMessage).toContain('You logged out of the secure area!');
  });
});
