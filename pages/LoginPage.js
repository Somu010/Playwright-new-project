import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

/**
 * Login Page Object Model
 * Contains all selectors and methods for login page interactions
 */
export class LoginPage extends BasePage {
  // Selectors
  usernameField = '[data-test="username"]';
  passwordField = '[data-test="password"]';
  loginButton = '[data-test="login-button"]';
  appLogo = '.login_logo';

  /**
   * Navigate to login page
   */
  async navigateToLoginPage() {
    await this.goto('https://www.saucedemo.com/');
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded() {
    await this.waitForElement(this.usernameField);
    await expect(this.page.locator(this.usernameField)).toBeVisible();
  }

  /**
   * Enter username
   */
  async enterUsername(username) {
    await this.click(this.usernameField);
    await this.fill(this.usernameField, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password) {
    await this.click(this.passwordField);
    await this.fill(this.passwordField, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    await this.click(this.loginButton);
    await this.waitForNavigation();
  }

  /**
   * Login with credentials
   */
  async login(username, password) {
    await this.verifyLoginPageLoaded();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Verify username field is visible
   */
  async isUsernameFieldVisible() {
    return await this.isVisible(this.usernameField);
  }

  /**
   * Verify password field is visible
   */
  async isPasswordFieldVisible() {
    return await this.isVisible(this.passwordField);
  }

  /**
   * Verify login button is visible
   */
  async isLoginButtonVisible() {
    return await this.isVisible(this.loginButton);
  }
}
