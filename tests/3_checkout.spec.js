import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
import { logInfo } from '../utils/helpers.js';

test.describe('Checkout Tests', () => {
  let loginPage;
  let homePage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    checkoutPage = new CheckoutPage(page);
    logInfo('Initializing all page objects');

    // Login before each test
    const credentials = testData.users.visualUser;
    await loginPage.navigateToLoginPage();
    await loginPage.login(credentials.username, credentials.password);
    logInfo('User logged in successfully');

    await homePage.verifyHomePageLoaded();
    logInfo('Home page loaded');

    // Add items to cart
    await homePage.addMultipleItemsToCart();
    logInfo('Added multiple items to cart');
  });

  test('Complete full checkout process', async () => {
    logInfo('Starting full checkout process test');
    
    const checkoutData = testData.checkout.testCheckout1;
    
    await checkoutPage.openShoppingCart();
    logInfo('Shopping cart opened');
    
    await checkoutPage.verifyCartPageLoaded();
    logInfo('Cart page verified');
    
    await checkoutPage.clickCheckout();
    logInfo('Clicked checkout button');
    
    await checkoutPage.fillCheckoutInfo(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );
    logInfo('Checkout information filled');
    
    await checkoutPage.clickContinue();
    logInfo('Clicked continue button');
    
    await checkoutPage.clickFinish();
    logInfo('Clicked finish button');
    
    await checkoutPage.verifyOrderCompletion();
    logInfo('Order completion verified');
  });

  test('Verify cart contains items before checkout', async () => {
    logInfo('Starting cart verification test');
    
    await checkoutPage.openShoppingCart();
    logInfo('Shopping cart opened');
    
    await checkoutPage.verifyCartPageLoaded();
    logInfo('Cart page loaded and verified');
  });

  test('Verify checkout information form fields', async () => {
    logInfo('Starting checkout form fields test');
    
    await checkoutPage.openShoppingCart();
    logInfo('Shopping cart opened');
    
    await checkoutPage.clickCheckout();
    logInfo('Checkout button clicked');
    
    await checkoutPage.verifyCheckoutPageLoaded();
    logInfo('Checkout page loaded and verified');
  });

  test('Complete checkout with different user data', async () => {
    logInfo('Starting checkout with alternate user data');
    
    const checkoutData = testData.checkout.testCheckout2;
    
    await checkoutPage.completeCheckout(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );
    logInfo('Checkout completed successfully with alternate user data');
  });

  test('Verify back to products button after order completion', async () => {
    logInfo('Starting back to products button test');
    
    const checkoutData = testData.checkout.testCheckout3;
    
    await checkoutPage.openShoppingCart();
    await checkoutPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );
    await checkoutPage.clickContinue();
    await checkoutPage.clickFinish();
    logInfo('Order completed');
    
    expect(await checkoutPage.isBackToProductsButtonVisible()).toBeTruthy();
    logInfo('Back to products button is visible');
    
    await checkoutPage.clickBackToProducts();
    logInfo('Clicked back to products button');
    
    // Verify we're back on products page
    await expect(checkoutPage.page).toHaveURL(/.*inventory/);
    logInfo('Back to products page verified');
  });
});