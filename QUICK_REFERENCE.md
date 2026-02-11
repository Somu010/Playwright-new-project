# POM Framework - Quick Reference

## Installation & Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm run test:login
npm run test:homepage
npm run test:checkout

# Run in different modes
npm run test:ui          # Interactive UI mode
npm run test:debug       # Debug mode with browser
npm run test:headed      # Show browser while running
npm run test:chrome      # Chromium only
npm run test:firefox     # Firefox only
npm run test:webkit      # Safari only

# View test report
npm run test:report
```

## Page Object Import & Initialization

```javascript
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

// In test
const loginPage = new LoginPage(page);
const homePage = new HomePage(page);
const checkoutPage = new CheckoutPage(page);
```

## Test Data Usage

```javascript
import testData from '../fixtures/testData.json' with { type: 'json' };

// Access user data
const user = testData.users.visualUser;
console.log(user.username);  // "visual_user"
console.log(user.password);  // "secret_sauce"

// Access checkout data
const checkout = testData.checkout.testCheckout1;
console.log(checkout.firstName);  // "somu"

// Access product data
const product = testData.products.backpack;
```

## Common Page Object Methods

### BasePage Methods (Available to All Pages)

```javascript
// Navigation & Waiting
await loginPage.goto(url);
await loginPage.waitForElement(selector);
await loginPage.waitForNavigation();

// Interactions
await loginPage.click(selector);
await loginPage.fill(selector, text);
await loginPage.getByRole(role, options);

// Verification
const text = await loginPage.getText(selector);
const isVisible = await loginPage.isVisible(selector);

// Screenshots
await loginPage.takeScreenshot('login_page');
```

### LoginPage Methods

```javascript
await loginPage.navigateToLoginPage();
await loginPage.verifyLoginPageLoaded();
await loginPage.enterUsername(username);
await loginPage.enterPassword(password);
await loginPage.clickLoginButton();
await loginPage.login(username, password);  // Complete flow

// Verification
const isUserFieldVisible = await loginPage.isUsernameFieldVisible();
const isPassFieldVisible = await loginPage.isPasswordFieldVisible();
const isLoginBtnVisible = await loginPage.isLoginButtonVisible();
```

### HomePage Methods

```javascript
await homePage.verifyHomePageLoaded();
await homePage.openMenu();
await homePage.closeMenu();
await homePage.toggleMenu();

// Add to cart
await homePage.addBackpackToCart();
await homePage.addBikeLightToCart();
await homePage.addAllThingsShirtToCart();
await homePage.addMultipleItemsToCart();  // Add all 3

// Verification
await homePage.verifyItemsAddedToCart(3);
const count = await homePage.getCartItemCount();
```

### CheckoutPage Methods

```javascript
// Cart & Checkout Navigation
await checkoutPage.openShoppingCart();
await checkoutPage.verifyCartPageLoaded();
await checkoutPage.clickCheckout();

// Form Filling
await checkoutPage.verifyCheckoutPageLoaded();
await checkoutPage.enterFirstName(firstName);
await checkoutPage.enterLastName(lastName);
await checkoutPage.enterPostalCode(postalCode);
await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);

// Completing Checkout
await checkoutPage.clickContinue();
await checkoutPage.clickFinish();
await checkoutPage.clickBackToProducts();

// Complete Workflow
await checkoutPage.completeCheckout(firstName, lastName, postalCode);

// Verification
await checkoutPage.verifyOrderCompletion();
const isBtnVisible = await checkoutPage.isFinishButtonVisible();
```

## Helper Functions

```javascript
import {
  getCurrentDate,
  delay,
  generateRandomString,
  generateRandomEmail,
  generateRandomNumber,
  logInfo,
  logWarning,
  logError
} from '../utils/helpers.js';

// Date functions
const date = getCurrentDate('YYYY-MM-DD');
const date2 = getCurrentDate('DD/MM/YYYY');

// Timing
await delay(1000);  // Wait 1 second

// Generate test data
const randomId = generateRandomString(10);
const randomEmail = generateRandomEmail();
const randomNum = generateRandomNumber(1, 100);

// Logging
logInfo('Test started');
logWarning('Something might be wrong');
logError('Test failed');
```

## Test Structure Template

```javascript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
import { logInfo } from '../utils/helpers.js';

test.describe('Feature Tests', () => {
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    logInfo('Page objects initialized');

    // Setup - Login before each test
    const credentials = testData.users.visualUser;
    await loginPage.navigateToLoginPage();
    await loginPage.login(credentials.username, credentials.password);
    logInfo('User logged in');
  });

  test('test description', async () => {
    logInfo('Test started');
    
    // Arrange
    const testValue = testData.checkout.testCheckout1;
    
    // Act
    await homePage.addMultipleItemsToCart();
    logInfo('Items added to cart');
    
    // Assert
    await homePage.verifyItemsAddedToCart(3);
    expect(true).toBeTruthy();
    
    logInfo('Test completed successfully');
  });

  test.afterEach(async () => {
    logInfo('Test cleanup');
  });
});
```

## Frequently Used Patterns

### Pattern 1: Login Before Test
```javascript
test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  const credentials = testData.users.visualUser;
  
  await loginPage.navigateToLoginPage();
  await loginPage.login(credentials.username, credentials.password);
});
```

### Pattern 2: Complete User Journey
```javascript
test('complete purchase', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const homePage = new HomePage(page);
  const checkoutPage = new CheckoutPage(page);
  const credentials = testData.users.visualUser;
  const checkoutData = testData.checkout.testCheckout1;

  // Login
  await loginPage.navigateToLoginPage();
  await loginPage.login(credentials.username, credentials.password);
  
  // Add items
  await homePage.addMultipleItemsToCart();
  
  // Checkout
  await checkoutPage.openShoppingCart();
  await checkoutPage.clickCheckout();
  await checkoutPage.fillCheckoutInfo(
    checkoutData.firstName,
    checkoutData.lastName,
    checkoutData.postalCode
  );
  await checkoutPage.clickContinue();
  await checkoutPage.clickFinish();
  
  // Verify
  await checkoutPage.verifyOrderCompletion();
});
```

### Pattern 3: Verify Page State
```javascript
test('verify page elements', async () => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateToLoginPage();
  
  expect(await loginPage.isUsernameFieldVisible()).toBeTruthy();
  expect(await loginPage.isPasswordFieldVisible()).toBeTruthy();
  expect(await loginPage.isLoginButtonVisible()).toBeTruthy();
});
```

### Pattern 4: Call Page Verification Methods
```javascript
test('verify page loaded', async () => {
  const loginPage = new LoginPage(page);
  
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  
  const homePage = new HomePage(page);
  const credentials = testData.users.visualUser;
  await loginPage.login(credentials.username, credentials.password);
  await homePage.verifyHomePageLoaded();
});
```

## Debugging Tips

### 1. Use Debug Mode
```bash
npm run test:debug
```
Opens interactive Playwright Inspector

### 2. Add Logging
```javascript
import { logInfo, logError } from '../utils/helpers.js';

logInfo('Starting test');
await someAction();
logInfo('Action completed');
```

### 3. Use Headed Mode
```bash
npm run test:headed
```
Opens browser window so you can see what's happening

### 4. Add Waits
```javascript
await loginPage.waitForElement('[data-test="element"]');
await loginPage.page.waitForTimeout(1000);  // Wait 1 second
```

### 5. Take Screenshots
```javascript
await loginPage.takeScreenshot('after-login');
```

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Element not found | Add `waitForElement()` before interaction |
| Import not recognized | Ensure `.js` extension in imports |
| Test data not found | Check `fixtures/testData.json` exists |
| Selector not working | Use DevTools, update selector in page object |
| Tests run sequentially | Check `fullyParallel: true` in config |
| Module errors | Verify `type: "module"` in package.json |

## Directory Quick Links

```
📁 tests/              ← Add new test files here
📁 pages/              ← Add new page objects here
📁 utils/              ← Add helper functions here
📁 fixtures/           ← Add test data here
📄 package.json        ← Add test scripts here
```

## ES6 Module Import Rules

✅ Correct:
```javascript
import { LoginPage } from '../pages/LoginPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };
```

❌ Incorrect:
```javascript
import { LoginPage } from '../pages/LoginPage';
import testData from '../fixtures/testData.json';
```

## Adding New Test Data

1. Open `fixtures/testData.json`
2. Add new section:
```json
{
  "newDataCategory": {
    "newData": "value"
  }
}
```
3. Use in tests:
```javascript
const newData = testData.newDataCategory.newData;
```

## Creating New Page Object

1. Create file: `pages/NewPage.js`
2. Extend BasePage:
```javascript
import { BasePage } from './BasePage.js';

export class NewPage extends BasePage {
  selector1 = '[data-test="element"]';
  
  async methodName() {
    // Implementation
  }
}
```
3. Use in test:
```javascript
import { NewPage } from '../pages/NewPage.js';
const newPage = new NewPage(page);
```

## Quick Commands Reference

```bash
# Installation
npm install                    # Install dependencies
npx playwright install         # Install browsers

# Running Tests
npm test                       # Run all tests
npm run test:ui               # Interactive mode
npm run test:debug            # Debug mode
npm run test:headed           # See browser
npm run test:chrome           # Chromium only
npm run test:report           # View report

# Individual Suites
npm run test:login            # Login tests
npm run test:homepage         # Homepage tests
npm run test:checkout         # Checkout tests
```

---

## Documentation Files

- **README.md** - Main documentation
- **POM_GUIDE.md** - Detailed POM patterns
- **TEST_STRUCTURE.md** - Project structure guide
- **QUICK_REFERENCE.md** - This file
- **framework.md** - Framework guidelines

---

**Happy Testing!** 🚀

For more details, see the full documentation files.
