import { expect } from '@playwright/test';

/**
 * Base Page class with common functionality for all page objects
 */
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to URL
   */
  async goto(url) {
    await this.page.goto(url);
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }

  /**
   * Click on element
   */
  async click(selector) {
    await this.page.locator(selector).click();
  }

  /**
   * Fill text in input field
   */
  async fill(selector, text) {
    await this.page.locator(selector).fill(text);
  }

  /**
   * Get text from element
   */
  async getText(selector) {
    return await this.page.locator(selector).textContent();
  }

  /**
   * Check if element is visible
   */
  async isVisible(selector) {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Get element by role
   */
  getByRole(role, options) {
    return this.page.getByRole(role, options);
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
