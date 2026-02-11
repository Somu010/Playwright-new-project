import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
import { logInfo } from '../utils/helpers.js';

/**
 * Example test using POM pattern
 * This demonstrates how to structure tests using the Page Object Model
 */
test.describe('Example Test Suite', () => {
  let loginPage;
  let homePage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    // Initialize all page objects
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    checkoutPage = new CheckoutPage(page);
    logInfo('All page objects initialized');
  });

  test('Complete user journey - Login to Checkout', async () => {
    logInfo('Starting complete user journey test');

    // Step 1: Login
    const credentials = testData.users.visualUser;
    await loginPage.navigateToLoginPage();
    logInfo('Navigated to login page');

    await loginPage.login(credentials.username, credentials.password);
    logInfo('User logged in successfully');

    // Step 2: Add items to cart
    await homePage.verifyHomePageLoaded();
    logInfo('Home page loaded');

    await homePage.addMultipleItemsToCart();
    logInfo('Added multiple items to cart');

    // Step 3: Complete checkout
    const checkoutData = testData.checkout.testCheckout1;
    await checkoutPage.openShoppingCart();
    await checkoutPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    logInfo('Checkout completed successfully');

    // Verify order completion
    await checkoutPage.verifyOrderCompletion();
    logInfo('Order completion verified');
  });
});
