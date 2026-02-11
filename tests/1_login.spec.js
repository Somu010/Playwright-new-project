import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
import { logInfo } from '../utils/helpers.js';

test.describe('Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    logInfo('Initializing LoginPage object');
  });

  test('Login with visual user credentials', async () => {
    logInfo('Starting login test with visual user');
    const credentials = testData.users.visualUser;
    
    await loginPage.navigateToLoginPage();
    logInfo('Navigated to login page');
    
    await loginPage.login(credentials.username, credentials.password);
    logInfo('Login successful');
    
    // Verify successful login by checking if we're on products page
    await expect(loginPage.page).toHaveURL(/.*inventory/);
    logInfo('Login verification passed');
  });

  test('Verify all login page elements are visible', async () => {
    logInfo('Starting login page UI elements verification');
    
    await loginPage.navigateToLoginPage();
    logInfo('Navigated to login page');
    
    expect(await loginPage.isUsernameFieldVisible()).toBeTruthy();
    logInfo('Username field is visible');
    
    expect(await loginPage.isPasswordFieldVisible()).toBeTruthy();
    logInfo('Password field is visible');
    
    expect(await loginPage.isLoginButtonVisible()).toBeTruthy();
    logInfo('Login button is visible');
  });

  test('Login with standard user credentials', async () => {
    logInfo('Starting login test with standard user');
    const credentials = testData.users.standardUser;
    
    await loginPage.navigateToLoginPage();
    logInfo('Navigated to login page');
    
    await loginPage.login(credentials.username, credentials.password);
    logInfo('Login successful');
    
    await expect(loginPage.page).toHaveURL(/.*inventory/);
    logInfo('Login verification passed');
  });
});