# Playwright Automation Framework - Page Object Model (POM)

## Overview

This is a professional Playwright automation framework built using the **Page Object Model (POM)** design pattern. It provides a scalable, maintainable, and reusable test architecture for web application testing.

## Project Structure

```
Latest project/
├── tests/
│   ├── 1_login.spec.js           # Login tests
│   ├── 2_homepage.spec.js         # Homepage tests
│   ├── 3_checkout.spec.js         # Checkout tests
│   └── example.spec.js            # Example test template
├── pages/
│   ├── BasePage.js                # Base class for all page objects
│   ├── LoginPage.js               # Login page object
│   ├── HomePage.js                # Home page object
│   └── CheckoutPage.js            # Checkout page object
├── utils/
│   └── helpers.js                 # Utility helper functions
├── fixtures/
│   └── testData.json              # Test data (users, checkout info, products)
├── package.json                   # Project dependencies and scripts
├── playwright.config.js           # Playwright configuration
├── framework.md                   # Framework guidelines
└── README.md                      # This file
```

## Key Features

- ✅ **Page Object Model (POM)** - Encapsulated page interactions
- ✅ **Reusable Components** - BasePage class for shared functionality
- ✅ **Test Data Management** - JSON-based test data fixtures
- ✅ **Utility Functions** - Helper functions for common operations
- ✅ **Logging** - Built-in logging for test information
- ✅ **Multiple Test Scripts** - Run specific test suites as needed
- ✅ **Cross-Browser Support** - Chromium, Firefox, and WebKit
- ✅ **ES6 Modules** - Modern JavaScript module system

## Installation

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Verify installation:**
   ```bash
   npx playwright install
   ```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test Suite
```bash
npm run test:login      # Run login tests only
npm run test:homepage   # Run homepage tests only
npm run test:checkout   # Run checkout tests only
```

### Run Tests with Different Modes

```bash
npm run test:ui         # Run in UI mode (interactive)
npm run test:debug      # Run in debug mode
npm run test:headed     # Run in headed mode (browser visible)
npm run test:chrome     # Run only on Chromium
npm run test:firefox    # Run only on Firefox
npm run test:webkit     # Run only on WebKit
```

### View Test Report
```bash
npm run test:report     # Display HTML test report
```

## Understanding the POM Pattern

### What is POM?

Page Object Model is a design pattern that:
- **Encapsulates** page elements and interactions into logical objects
- **Reduces redundancy** by centralizing element selectors
- **Improves maintainability** when UI changes occur
- **Makes tests more readable** and easy to understand

### Benefits

| Benefit | Description |
|---------|-------------|
| **Maintainability** | Element changes only need to be updated in one place |
| **Readability** | Tests read like plain English sentences |
| **Reusability** | Common interactions can be used across multiple tests |
| **Scalability** | Easy to add new pages and tests |
| **Debugging** | Easier to identify and fix issues |

## Page Objects Explained

### BasePage (Base Class)

Contains common functionality used by all page objects:

```javascript
class BasePage {
  goto(url)              // Navigate to URL
  click(selector)        // Click element
  fill(selector, text)   // Fill input field
  getText(selector)      // Get element text
  isVisible(selector)    // Check if element is visible
}
```

### LoginPage

Handles all login page interactions:

```javascript
await loginPage.navigateToLoginPage();
await loginPage.login(username, password);
await loginPage.enterUsername(username);
await loginPage.enterPassword(password);
```

### HomePage

Manages home page interactions:

```javascript
await homePage.addBackpackToCart();
await homePage.addBikeLightToCart();
await homePage.addMultipleItemsToCart();
await homePage.verifyItemsAddedToCart(count);
```

### CheckoutPage

Handles checkout process:

```javascript
await checkoutPage.openShoppingCart();
await checkoutPage.clickCheckout();
await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
await checkoutPage.completeCheckout(firstName, lastName, postalCode);
```

## Test Data Management

Test data is managed in `fixtures/testData.json`:

```json
{
  "users": {
    "visualUser": {
      "username": "visual_user",
      "password": "secret_sauce"
    }
  },
  "checkout": {
    "testCheckout1": {
      "firstName": "somu",
      "lastName": "s",
      "postalCode": "60018"
    }
  }
}
```

### Using Test Data in Tests

```javascript
import testData from '../fixtures/testData.json' with { type: 'json' };

const credentials = testData.users.visualUser;
const checkoutData = testData.checkout.testCheckout1;
```

## Utility Functions

The `utils/helpers.js` file provides utility functions:

```javascript
getCurrentDate(format)           // Get current date
delay(ms)                        // Wait for specified time
generateRandomString(length)     // Generate random string
generateRandomEmail()            // Generate random email
logInfo(message)                 // Log information
logWarning(message)              // Log warning
logError(message)                // Log error
```

## Test Structure

Each test file follows a consistent structure:

```javascript
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };

test.describe('Feature Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    loginPage = new LoginPage(page);
    
    // Perform setup (e.g., login)
  });

  test('should perform action', async () => {
    // Arrange
    const testDataValues = testData.users.visualUser;
    
    // Act
    await loginPage.login(testDataValues.username, testDataValues.password);
    
    // Assert
    await expect(page).toHaveURL(/.*inventory/);
  });

  test.afterEach(async () => {
    // Cleanup if needed
  });
});
```

## Best Practices

### 1. Always Use Page Objects
```javascript
// ✅ Good
await loginPage.login(username, password);

// ❌ Avoid
await page.locator('[data-test="username"]').fill(username);
```

### 2. Use Test Data from Fixtures
```javascript
// ✅ Good
const credentials = testData.users.visualUser;

// ❌ Avoid
const username = 'visual_user';
const password = 'secret_sauce';
```

### 3. Add Logging for Debugging
```javascript
// ✅ Good
logInfo('User logged in successfully');

// ❌ Avoid
// No logging
```

### 4. Use Meaningful Test Descriptions
```javascript
// ✅ Good
test('User can login with valid credentials', async () => {

// ❌ Avoid
test('test', async () => {
```

### 5. Follow AAA Pattern (Arrange-Act-Assert)
```javascript
test('Complete checkout process', async () => {
  // Arrange
  const checkoutData = testData.checkout.testCheckout1;
  
  // Act
  await checkoutPage.completeCheckout(...);
  
  // Assert
  await checkoutPage.verifyOrderCompletion();
});
```

## Writing New Tests

### Step 1: Create Test File
Create a new file in the `tests/` directory:
```javascript
// tests/new_feature.spec.js
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('New Feature Tests', () => {
  // Your tests here
});
```

### Step 2: Reference Existing Page Objects
```javascript
let loginPage = new LoginPage(page);
await loginPage.login(username, password);
```

### Step 3: Create New Page Objects if Needed
Create a new file in `pages/` directory:
```javascript
// pages/NewPage.js
import { BasePage } from './BasePage.js';

export class NewPage extends BasePage {
  // Selectors
  selector1 = '[data-test="element"]';
  
  // Methods
  async methodName() {
    // Implementation
  }
}
```

## Troubleshooting

### Tests Not Running
```bash
# Check if Playwright is installed
npx playwright install

# Verify package.json has correct type: "module"
```

### Import Errors
Ensure all imports use the `.js` extension:
```javascript
// ✅ Correct
import { LoginPage } from '../pages/LoginPage.js';

// ❌ Incorrect
import { LoginPage } from '../pages/LoginPage';
```

### Element Not Found
1. Check if selector is correct in the page object
2. Add wait conditions using `waitForElement()`
3. Use `--debug` mode to inspect elements

## Configuration

### Playwright Config (`playwright.config.js`)

Key configurations:
- **testDir**: Location of test files (`./tests`)
- **fullyParallel**: Run tests in parallel
- **retries**: Retry failed tests (2 on CI, 0 locally)
- **reporter**: HTML report generation
- **projects**: Browser configurations (Chromium, Firefox, WebKit)

## CI/CD Integration

The framework is ready for CI/CD pipelines. Add to your workflow:

```bash
# Install dependencies
npm install

# Run all tests
npm test

# View results
npm run test:report
```

## Contributing

When adding new tests or page objects:
1. Follow the existing code structure
2. Add comprehensive comments
3. Use meaningful names
4. Update this README if needed
5. Use test data from fixtures

## Support

For issues or questions:
1. Check the `framework.md` for guidelines
2. Review existing test examples
3. Consult `POM_GUIDE.md` for detailed patterns

## License

ISC

---

**Happy Testing!** 🎭✨
