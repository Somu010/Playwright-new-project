import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

/**
 * Checkout Page Object Model
 * Contains all selectors and methods for checkout process
 */
export class CheckoutPage extends BasePage {
  // Selectors
  shoppingCartLink = '[data-test="shopping-cart-link"]';
  checkoutButton = '[data-test="checkout"]';
  firstNameField = '[data-test="firstName"]';
  lastNameField = '[data-test="lastName"]';
  postalCodeField = '[data-test="postalCode"]';
  continueButton = '[data-test="continue"]';
  finishButton = '[data-test="finish"]';
  backToProductsButton = '[data-test="back-to-products"]';
  successMessage = '.complete-header';
  cartItem = '.cart_item';

  /**
   * Open shopping cart
   */
  async openShoppingCart() {
    await this.click(this.shoppingCartLink);
    await this.waitForNavigation();
  }

  /**
   * Verify shopping cart page is loaded
   */
  async verifyCartPageLoaded() {
    await this.waitForElement(this.checkoutButton);
    await expect(this.page.locator(this.checkoutButton)).toBeVisible();
  }

  /**
   * Click checkout button
   */
  async clickCheckout() {
    await this.click(this.checkoutButton);
    await this.waitForNavigation();
  }

  /**
   * Verify checkout page is loaded
   */
  async verifyCheckoutPageLoaded() {
    await this.waitForElement(this.firstNameField);
    await expect(this.page.locator(this.firstNameField)).toBeVisible();
  }

  /**
   * Enter first name
   */
  async enterFirstName(firstName) {
    await this.click(this.firstNameField);
    await this.fill(this.firstNameField, firstName);
  }

  /**
   * Enter last name
   */
  async enterLastName(lastName) {
    await this.click(this.lastNameField);
    await this.fill(this.lastNameField, lastName);
  }

  /**
   * Enter postal code
   */
  async enterPostalCode(postalCode) {
    await this.click(this.postalCodeField);
    await this.fill(this.postalCodeField, postalCode);
  }

  /**
   * Fill checkout information
   */
  async fillCheckoutInfo(firstName, lastName, postalCode) {
    await this.verifyCheckoutPageLoaded();
    await this.enterFirstName(firstName);
    await this.enterLastName(lastName);
    await this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button
   */
  async clickContinue() {
    await this.click(this.continueButton);
    await this.waitForNavigation();
  }

  /**
   * Verify continue button is visible
   */
  async isContinueButtonVisible() {
    return await this.isVisible(this.continueButton);
  }

  /**
   * Click finish button
   */
  async clickFinish() {
    await this.click(this.finishButton);
    await this.waitForNavigation();
  }

  /**
   * Verify finish button is visible
   */
  async isFinishButtonVisible() {
    return await this.isVisible(this.finishButton);
  }

  /**
   * Verify order completion
   */
  async verifyOrderCompletion() {
    await expect(this.page.locator(this.successMessage)).toBeVisible();
  }

  /**
   * Click back to products button
   */
  async clickBackToProducts() {
    await this.click(this.backToProductsButton);
    await this.waitForNavigation();
  }

  /**
   * Verify back to products button is visible
   */
  async isBackToProductsButtonVisible() {
    return await this.isVisible(this.backToProductsButton);
  }

  /**
   * Complete entire checkout process
   */
  async completeCheckout(firstName, lastName, postalCode) {
    await this.openShoppingCart();
    await this.verifyCartPageLoaded();
    await this.clickCheckout();
    await this.fillCheckoutInfo(firstName, lastName, postalCode);
    await this.clickContinue();
    await this.clickFinish();
    await this.verifyOrderCompletion();
  }
}
