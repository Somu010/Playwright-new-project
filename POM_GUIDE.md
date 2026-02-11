# Page Object Model (POM) Implementation Guide

## Overview

This document provides a comprehensive guide to the Page Object Model implementation in this Playwright framework.

## What is Page Object Model?

The Page Object Model is a design pattern that represents web pages as classes. Each class encapsulates:
- **Element selectors** (locators)
- **Element interactions** (methods)
- **Verification logic** (assertions)

## Architecture

### Class Hierarchy

```
BasePage (Generic Page Functionality)
   ├── LoginPage (Login-specific actions)
   ├── HomePage (Home Page-specific actions)
   └── CheckoutPage (Checkout process-specific actions)
```

## BasePage Class

The `BasePage.js` serves as the foundation for all page objects:

```javascript
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Common methods used by all pages
  async goto(url)
  async click(selector)
  async fill(selector, text)
  async getText(selector)
  async isVisible(selector)
  async waitForElement(selector)
}
```

### Why BasePage?

1. **DRY Principle** - Don't Repeat Yourself
2. **Consistency** - Same methods across all pages
3. **Maintainability** - Update common logic in one place
4. **Scalability** - Easy to add common functionality

## Creating a Page Object

### Full Example: LoginPage

```javascript
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  // 1. Define Selectors
  usernameField = '[data-test="username"]';
  passwordField = '[data-test="password"]';
  loginButton = '[data-test="login-button"]';

  // 2. Navigate to Page
  async navigateToLoginPage() {
    await this.goto('https://www.saucedemo.com/');
  }

  // 3. Verify Page Loaded
  async verifyLoginPageLoaded() {
    await this.waitForElement(this.usernameField);
    await expect(this.page.locator(this.usernameField)).toBeVisible();
  }

  // 4. Basic Actions (Low-level)
  async enterUsername(username) {
    await this.click(this.usernameField);
    await this.fill(this.usernameField, username);
  }

  async enterPassword(password) {
    await this.click(this.passwordField);
    await this.fill(this.passwordField, password);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
    await this.waitForNavigation();
  }

  // 5. High-level Business Methods
  async login(username, password) {
    await this.verifyLoginPageLoaded();
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  // 6. Verification Methods
  async isUsernameFieldVisible() {
    return await this.isVisible(this.usernameField);
  }
}
```

## Action Hierarchy

### Level 1: Basic Actions
Elementary interactions with the page:
```javascript
async click(selector)
async fill(selector, text)
async getText(selector)
```

### Level 2: Page-Specific Actions
Higher-level actions on specific elements:
```javascript
async enterUsername(username) {
  await this.click(this.usernameField);
  await this.fill(this.usernameField, username);
}
```

### Level 3: Business Operations
Complete user workflows:
```javascript
async login(username, password) {
  await this.verifyLoginPageLoaded();
  await this.enterUsername(username);
  await this.enterPassword(password);
  await this.clickLoginButton();
}
```

## Selector Management

### Current Approach: Direct Assignment
```javascript
export class LoginPage extends BasePage {
  usernameField = '[data-test="username"]';
  passwordField = '[data-test="password"]';
}
```

### Alternative Approach: Getter Method
```javascript
export class LoginPage extends BasePage {
  get usernameField() {
    return '[data-test="username"]';
  }
}
```

### XPath Selectors (When CSS won't work)
```javascript
loginButton = '//button[@class="login-btn"]';
```

### Using getByRole (Recommended for Accessibility)
```javascript
async openMenu() {
  await this.getByRole('button', { name: 'Open Menu' }).click();
}
```

## Test Patterns with POM

### Pattern 1: Simple Action Test
```javascript
test('Click login button', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateToLoginPage();
  await loginPage.clickLoginButton();
});
```

### Pattern 2: Workflow Test
```javascript
test('Complete login workflow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  
  // Arrange
  const credentials = testData.users.visualUser;
  
  // Act
  await loginPage.navigateToLoginPage();
  await loginPage.login(credentials.username, credentials.password);
  
  // Assert
  await homePage.verifyHomePageLoaded();
});
```

### Pattern 3: Multiple Page Interaction
```javascript
test('Complete purchase flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const checkoutPage = new CheckoutPage(page);
  
  // Login
  await loginPage.navigateToLoginPage();
  await loginPage.login(username, password);
  
  // Add to cart
  await homePage.addMultipleItemsToCart();
  
  // Checkout
  await checkoutPage.completeCheckout(firstName, lastName, zipCode);
});
```

## Common Patterns & Solutions

### Pattern 1: Wait for Element
```javascript
async verifyPageLoaded() {
  await this.waitForElement(this.pageTitle);
  await expect(this.page.locator(this.pageTitle)).toBeVisible();
}
```

### Pattern 2: Get and Verify Text
```javascript
async verifyMessageDisplayed(expectedText) {
  const actualText = await this.getText(this.messageLocator);
  expect(actualText).toContain(expectedText);
}
```

### Pattern 3: Dropdown Selection
```javascript
selectDropdownOption = '[role="combobox"]';
dropdownOption = (option) => `[role="option"]:has-text("${option}")`;

async selectFromDropdown(option) {
  await this.click(this.selectDropdownOption);
  await this.click(this.dropdownOption(option));
}
```

### Pattern 4: Table Operations
```javascript
tableRows = '.table-row';

async getRowCount() {
  return await this.page.locator(this.tableRows).count();
}

async getRowByText(searchText) {
  const row = `//tr[contains(., "${searchText}")]`;
  return this.page.locator(row);
}
```

### Pattern 5: Modal/Dialog Handling
```javascript
modalOverlay = '.modal';
modalCloseButton = '[data-test="modal-close"]';

async waitForModalToAppear() {
  await this.waitForElement(this.modalOverlay);
}

async closeModal() {
  await this.click(this.modalCloseButton);
  await this.page.waitForSelector(this.modalOverlay, { state: 'hidden' });
}
```

## Advanced Techniques

### 1. Dynamic Selectors
```javascript
// Selector that changes based on parameter
cartItemRemoveButton = (itemName) => `[data-item="${itemName}"] .remove-btn`;

async removeFromCart(itemName) {
  await this.click(this.cartItemRemoveButton(itemName));
}

// Usage
await cartPage.removeFromCart('Backpack');
```

### 2. Conditional Actions
```javascript
async loginIfNotAlreadyLoggedIn(username, password) {
  const isLoggedIn = await this.isVisible(this.logoutButton);
  
  if (!isLoggedIn) {
    await this.login(username, password);
  }
}
```

### 3. Composite Operations
```javascript
async searchAndSelectProduct(searchTerm, productName) {
  await this.fillSearchField(searchTerm);
  await this.pressEnter();
  await this.selectProduct(productName);
}
```

### 4. Error Handling
```javascript
async loginWithErrorHandling(username, password) {
  try {
    await this.login(username, password);
  } catch (error) {
    logError(`Login failed: ${error.message}`);
    throw error;
  }
}
```

## Best Practices Summary

### 1. ✅ Naming Conventions
```javascript
// Always use clear, descriptive names
async clickLoginButton()        // Good
async clickBtn()                // Bad

// Methods should describe what they do
async completeCheckout()        // Good
async process()                 // Bad
```

### 2. ✅ Separation of Concerns
```javascript
// Page Object = What and How
// Test = When and Why

// ✅ In Page Object
async login(username, password) {
  await this.enterUsername(username);
  await this.enterPassword(password);
  await this.clickLoginButton();
}

// ✅ In Test
test('User can login', async () => {
  const loginPage = new LoginPage(page);
  await loginPage.login('user@example.com', 'password');
  await expect(page).toHaveURL(/.*dashboard/);
});
```

### 3. ✅ DRY Principle
```javascript
// ❌ Avoid duplication
async test1() {
  await page.locator('[data-test="username"]').fill('user');
}

async test2() {
  await page.locator('[data-test="username"]').fill('user');
}

// ✅ Use page object
async enterUsername(username) {
  await this.fill(this.usernameField, username);
}
```

### 4. ✅ Waits and Synchronization
```javascript
// Always wait for elements before interaction
async waitForPageLoad() {
  await this.waitForElement(this.mainContent);
  await this.page.waitForLoadState('networkidle');
}
```

### 5. ✅ Verification in Page Objects
```javascript
// Page objects should also verify page state
async verifyLoginPageLoaded() {
  await this.waitForElement(this.usernameField);
  await expect(this.page.locator(this.usernameField)).toBeVisible();
}

// Tests should use these verification methods
test('verify login page', async () => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
});
```

## Common Mistakes to Avoid

### ❌ Mistake 1: Hard-coding Test Data
```javascript
// Bad
await loginPage.login('visual_user', 'secret_sauce');

// Good
const credentials = testData.users.visualUser;
await loginPage.login(credentials.username, credentials.password);
```

### ❌ Mistake 2: No Wait Conditions
```javascript
// Bad
await this.click(this.loginButton);
// assertion immediately after

// Good
await this.click(this.loginButton);
await this.waitForNavigation();
// assertion after wait
```

### ❌ Mistake 3: Multiple Assertions per Test
```javascript
// Bad
test('user journey', async () => {
  await loginPage.login(user, pass);
  expect(successMessage).toBeTruthy();
  await homePage.addToCart();
  expect(cartCount).toBe(1);
  // 5 more assertions...
});

// Good
test('user can login', async () => {
  await loginPage.login(user, pass);
  await homePage.verifyPageLoaded();
});

test('user can add to cart', async () => {
  await homePage.addToCart();
  await homePage.verifyCartCount(1);
});
```

### ❌ Mistake 4: Mixing Test Logic with Page Objects
```javascript
// Bad - Page Object contains test assertions
export class LoginPage extends BasePage {
  async login(username, password) {
    // ... login actions
    expect(someElement).toBeVisible(); // Wrong place!
  }
}

// Good - Page Objects are for interactions, tests are for assertions
export class LoginPage extends BasePage {
  async login(username, password) {
    // ... login actions
  }
  
  async verifyPageLoaded() {
    expect(someElement).toBeVisible();
  }
}

// Test file
await loginPage.login(username, password);
await loginPage.verifyPageLoaded();
```

## Extending Page Objects

### Adding New Methods
```javascript
export class HomePage extends BasePage {
  // Existing code...
  
  // New method
  async searchForProduct(productName) {
    await this.fill(this.searchField, productName);
    await this.click(this.searchButton);
    await this.waitForNavigation();
  }
}
```

### Overriding Base Methods
```javascript
export class HomePage extends BasePage {
  async waitForNavigation() {
    // Custom wait logic for this page
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForSelector(this.mainContent);
  }
}
```

## Summary

The Page Object Model provides a robust foundation for maintainable, scalable automation:

| Aspect | Benefit |
|--------|---------|
| **Encapsulation** | Selectors hidden in page objects |
| **Reusability** | Methods used across multiple tests |
| **Maintainability** | Single point of change for UI updates |
| **Readability** | Tests read like business scenarios |
| **Scalability** | Easy to add new pages and tests |

By following these patterns and best practices, you'll create a robust, maintainable test automation framework.

---

**Happy Testing!** 🚀
