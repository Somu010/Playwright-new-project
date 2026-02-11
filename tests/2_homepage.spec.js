import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
import { logInfo, delay } from '../utils/helpers.js';

test.describe('Home Page Tests', () => {
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    logInfo('Initializing LoginPage and HomePage objects');

    // Login before each test
    const credentials = testData.users.visualUser;
    await loginPage.navigateToLoginPage();
    await loginPage.login(credentials.username, credentials.password);
    logInfo('User logged in successfully');

    await homePage.verifyHomePageLoaded();
    logInfo('Home page loaded successfully');
  });

  test('Toggle menu open and close', async () => {
    logInfo('Starting menu toggle test');
    
    await homePage.toggleMenu();
    logInfo('Menu toggled successfully');
    
    // Verify we're still on home page
    await expect(homePage.page).toHaveURL(/.*inventory/);
    logInfo('Home page verification passed');
  });

  test('Add items to cart', async () => {
    logInfo('Starting add to cart test');
    
    await homePage.addMultipleItemsToCart();
    logInfo('Added multiple items to cart');
    
    await homePage.verifyItemsAddedToCart(3);
    logInfo('Verified 3 items are in cart');
  });

  test('Add single backpack to cart', async () => {
    logInfo('Starting add backpack test');
    
    await homePage.addBackpackToCart();
    logInfo('Added backpack to cart');
    
    await homePage.verifyItemsAddedToCart(1);
    logInfo('Verified 1 item (backpack) is in cart');
  });

  test('Add bike light to cart', async () => {
    logInfo('Starting add bike light test');
    
    await homePage.addBikeLightToCart();
    logInfo('Added bike light to cart');
    
    const cartCount = await homePage.getCartItemCount();
    expect(cartCount).toBe(1);
    logInfo('Verified cart item count is correct');
  });

  test('Add all products to cart', async () => {
    logInfo('Starting add all products test');
    
    await homePage.addBackpackToCart();
    logInfo('Added backpack');
    
    await delay(300);
    
    await homePage.addBikeLightToCart();
    logInfo('Added bike light');
    
    await delay(300);
    
    await homePage.addAllThingsShirtToCart();
    logInfo('Added shirt');
    
    await homePage.verifyItemsAddedToCart(3);
    logInfo('All 3 products verified in cart');
  });
});