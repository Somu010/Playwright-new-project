import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

/**
 * Home Page Object Model
 * Contains all selectors and methods for home page interactions
 */
export class HomePage extends BasePage {
  // Selectors
  menuButton = 'button:has-text("Open Menu")';
  closeMenuButton = 'button:has-text("Close Menu")';
  backpackAddToCart = '[data-test="add-to-cart-sauce-labs-backpack"]';
  bikeLightAddToCart = '[data-test="add-to-cart-sauce-labs-bike-light"]';
  allThingsShirtAddToCart = '[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]';
  cartBadge = '.shopping_cart_badge';
  productName = '.inventory_item_name';

  /**
   * Verify home page is loaded
   */
  async verifyHomePageLoaded() {
    await this.waitForElement(this.backpackAddToCart);
  }

  /**
   * Open menu
   */
  async openMenu() {
    await this.getByRole('button', { name: 'Open Menu' }).click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Close menu
   */
  async closeMenu() {
    await this.getByRole('button', { name: 'Close Menu' }).click();
    await this.page.waitForTimeout(500);
  }

  /**
   * Toggle menu (open and close)
   */
  async toggleMenu() {
    await this.openMenu();
    await this.closeMenu();
  }

  /**
   * Add backpack to cart
   */
  async addBackpackToCart() {
    await this.click(this.backpackAddToCart);
  }

  /**
   * Add bike light to cart
   */
  async addBikeLightToCart() {
    await this.click(this.bikeLightAddToCart);
  }

  /**
   * Add all-things t-shirt to cart
   */
  async addAllThingsShirtToCart() {
    await this.click(this.allThingsShirtAddToCart);
  }

  /**
   * Add multiple items to cart
   */
  async addMultipleItemsToCart() {
    await this.addBackpackToCart();
    await this.addBikeLightToCart();
    await this.addAllThingsShirtToCart();
  }

  /**
   * Verify item added to cart by checking cart badge
   */
  async verifyItemsAddedToCart(expectedCount) {
    const badge = this.page.locator(this.cartBadge);
    await expect(badge).toContainText(expectedCount.toString());
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount() {
    const text = await this.getText(this.cartBadge);
    return parseInt(text);
  }
}
