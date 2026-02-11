# Project Structure & File Organization

## Directory Layout

```
Latest project/ (Root)
│
├── 📁 tests/
│   ├── 1_login.spec.js              ← Login test suite
│   ├── 2_homepage.spec.js            ← Homepage test suite
│   ├── 3_checkout.spec.js            ← Checkout test suite
│   └── example.spec.js               ← Example template
│
├── 📁 pages/
│   ├── BasePage.js                   ← Base class for all pages
│   ├── LoginPage.js                  ← Login page object
│   ├── HomePage.js                   ← Home page object
│   └── CheckoutPage.js               ← Checkout page object
│
├── 📁 utils/
│   └── helpers.js                    ← Utility functions
│
├── 📁 fixtures/
│   └── testData.json                 ← Test data and configuration
│
├── 📄 package.json                   ← Dependencies & scripts
├── 📄 playwright.config.js           ← Playwright configuration
├── 📄 README.md                      ← Main documentation
├── 📄 POM_GUIDE.md                   ← POM implementation guide
├── 📄 TEST_STRUCTURE.md              ← This file
└── 📄 framework.md                   ← Framework guidelines
```

## File Descriptions

### Test Files (`tests/`)

#### 1_login.spec.js
**Purpose:** Test login functionality
**Contains:**
- Login page loading verification
- Credential validation
- Multiple user login scenarios
- Error handling for login failures

**Key Tests:**
- Login with visual user
- Verify login page elements
- Login with standard user

**Usage:**
```bash
npm run test:login
```

#### 2_homepage.spec.js
**Purpose:** Test home page interactions
**Contains:**
- Menu toggle actions
- Product addition to cart
- Cart item verification
- Product browsing

**Key Tests:**
- Toggle menu open/close
- Add items to cart
- Verify cart updates
- Multiple product selections

**Usage:**
```bash
npm run test:homepage
```

#### 3_checkout.spec.js
**Purpose:** Test checkout process
**Contains:**
- Cart navigation
- Checkout form filling
- Order completion
- Receipt verification

**Key Tests:**
- Complete checkout flow
- Verify cart items
- Test checkout form
- Verify order completion

**Usage:**
```bash
npm run test:checkout
```

#### example.spec.js
**Purpose:** Template for new test suites
**Contains:**
- Example test structure
- Complete user journey example
- Best practices demonstration

**Usage:**
- Reference for creating new tests
- Copy as template for new feature tests

---

### Page Objects (`pages/`)

#### BasePage.js
**Purpose:** Foundation class for all page objects
**Responsibility:**
- Common element interactions (click, fill, getText)
- Navigation methods
- Wait conditions
- Common verifications

**Methods Provided:**
```javascript
goto(url)                    // Navigate to URL
click(selector)              // Click element
fill(selector, text)         // Fill input
getText(selector)            // Get text content
isVisible(selector)          // Check visibility
waitForElement(selector)     // Wait for element
waitForNavigation()          // Wait for page load
getByRole(role, options)     // Get element by role
takeScreenshot(name)         // Take screenshot
```

**Inheritance:**
```javascript
export class LoginPage extends BasePage {
  constructor(page) {
    super(page);  // Must call super
    this.page = page;
  }
}
```

#### LoginPage.js
**Purpose:** Encapsulate login page interactions
**Responsibility:**
- Login form element selectors
- Login actions
- Page verification
- Error handling

**Key Methods:**
```javascript
navigateToLoginPage()        // Go to login page
login(username, password)    // Complete login
enterUsername(username)      // Fill username field
enterPassword(password)      // Fill password field
clickLoginButton()           // Click login button
verifyLoginPageLoaded()      // Verify page ready
```

**Selectors:**
```javascript
usernameField = '[data-test="username"]'
passwordField = '[data-test="password"]'
loginButton = '[data-test="login-button"]'
```

#### HomePage.js
**Purpose:** Encapsulate home page interactions
**Responsibility:**
- Product selection
- Cart operations
- Menu interactions
- Product browsing

**Key Methods:**
```javascript
addBackpackToCart()          // Add backpack
addBikeLightToCart()         // Add bike light
addAllThingsShirtToCart()    // Add shirt
addMultipleItemsToCart()     // Add all items
verifyItemsAddedToCart(count)// Verify cart
getCartItemCount()           // Get cart quantity
openMenu()                   // Open menu
closeMenu()                  // Close menu
toggleMenu()                 // Toggle menu
```

#### CheckoutPage.js
**Purpose:** Encapsulate checkout process
**Responsibility:**
- Checkout form handling
- Order processing
- Payment information
- Order verification

**Key Methods:**
```javascript
openShoppingCart()           // Go to cart
clickCheckout()              // Start checkout
fillCheckoutInfo(...)        // Fill form
clickContinue()              // Continue
clickFinish()                // Complete order
completeCheckout(...)        // Full workflow
verifyOrderCompletion()      // Verify success
```

**Process Flow:**
```
openShoppingCart()
    ↓
verifyCartPageLoaded()
    ↓
clickCheckout()
    ↓
fillCheckoutInfo()
    ↓
clickContinue()
    ↓
clickFinish()
    ↓
verifyOrderCompletion()
```

---

### Utilities (`utils/`)

#### helpers.js
**Purpose:** Reusable utility functions
**Functions Provided:**

**Date & Time:**
```javascript
getCurrentDate(format)       // Get formatted date
// Formats: 'YYYY-MM-DD', 'DD/MM/YYYY', 'MM/DD/YYYY'
```

**Data Generation:**
```javascript
generateRandomString(length) // Random text
generateRandomEmail()        // Random email
generateRandomNumber(min, max) // Random number
```

**Timing:**
```javascript
delay(ms)                    // Wait milliseconds
```

**Logging:**
```javascript
logInfo(message)             // Log info
logWarning(message)          // Log warning
logError(message)            // Log error
```

**Usage Example:**
```javascript
import { logInfo, delay, generateRandomEmail } from '../utils/helpers.js';

test('create account', async () => {
  logInfo('Starting account creation');
  
  const email = generateRandomEmail();
  await page.fill('[data-test="email"]', email);
  
  await delay(1000);  // Wait 1 second
  
  logInfo('Account created successfully');
});
```

---

### Test Data (`fixtures/`)

#### testData.json
**Purpose:** Centralized test data management
**Structure:**

```json
{
  "users": {
    "visualUser": {
      "username": "visual_user",
      "password": "secret_sauce",
      "firstName": "Visual",
      "lastName": "User",
      "zipCode": "12345"
    },
    "standardUser": { ... },
    "performanceGlitchUser": { ... }
  },
  
  "checkout": {
    "testCheckout1": {
      "firstName": "somu",
      "lastName": "s",
      "postalCode": "60018"
    },
    "testCheckout2": { ... },
    "testCheckout3": { ... }
  },
  
  "products": {
    "backpack": "Sauce Labs Backpack",
    "bikeLight": "Sauce Labs Bike Light",
    "shirt": "test.allthethings() T-Shirt (Red)"
  }
}
```

**Usage:**
```javascript
import testData from '../fixtures/testData.json' with { type: 'json' };

const user = testData.users.visualUser;
const checkout = testData.checkout.testCheckout1;
const product = testData.products.backpack;
```

**Benefits:**
- Centralized data management
- Easy to update test data
- No hard-coded values in tests
- Easy test data variations

---

### Configuration Files

#### package.json
**Purpose:** Project metadata and dependencies
**Key Content:**

```json
"scripts": {
  "test": "playwright test",         // Run all tests
  "test:ui": "playwright test --ui", // Interactive mode
  "test:login": "playwright test 1_login.spec.js",
  // ... more scripts
},
"type": "module",  // Enable ES6 modules
"devDependencies": {
  "@playwright/test": "^1.58.2"
}
```

**Available Scripts:**
```bash
npm test              # Run all tests
npm run test:ui       # Run UI mode
npm run test:debug    # Debug mode
npm run test:headed   # Browser visible
npm run test:chrome   # Chromium only
npm run test:firefox  # Firefox only
npm run test:webkit   # Safari only
```

#### playwright.config.js
**Purpose:** Playwright configuration
**Key Settings:**

```javascript
{
  testDir: './tests',           // Test location
  fullyParallel: true,          // Parallel execution
  forbidOnly: true,             // Fail on .only
  retries: 0,                   // Retry failed tests
  workers: undefined,           // Workers count
  reporter: 'html',             // HTML reports
  use: {
    trace: 'on-first-retry'    // Trace on failure
  },
  projects: [                   // Supported browsers
    { name: 'chromium' },
    { name: 'firefox' },
    { name: 'webkit' }
  ]
}
```

---

## Data Flow

### Test Execution Flow

```
Test File (1_login.spec.js)
    ↓
Import Page Objects & Test Data
    ↓
Initialize Page Objects with page instance
    ↓
Call page object methods
    ↓
Page Object methods:
  - Use selectors
  - Perform actions
  - Call BasePage methods
    ↓
Assertions in test
    ↓
Test completes
```

### Import Chain

```
Test File
  ├── Pages (LoginPage, HomePage, CheckoutPage)
  │     └── BasePage (base functionality)
  ├── Test Data (testData.json)
  └── Utils (helpers.js)
```

---

## Architecture Patterns

### 1. Page Object Hierarchy

```
BasePage (Generic)
   ↓
LoginPage (Login-specific)
   ├── navigateToLoginPage()
   ├── login()
   └── verifyLoginPageLoaded()
```

### 2. Test Structure

```
Test Suite (describe)
  ├── Setup (beforeEach)
  │   ├── Initialize page objects
  │   ├── Navigate to page
  │   └── Prepare test data
  ├── Test Case 1
  ├── Test Case 2
  └── Teardown (afterEach)
```

### 3. Assertion Strategy

```
Arrange (Setup)
  └── Prepare test data & state
    ↓
Act (Execute)
  └── Perform actions via page objects
    ↓
Assert (Verify)
  └── Check results
```

---

## Best Practices by File Type

### In Page Objects:
✅ Encapsulate element selectors
✅ Define page-specific methods
✅ Implement verification methods
✅ Inherit from BasePage
❌ Don't include test assertions
❌ Don't use hard-coded test data

### In Tests:
✅ Use page objects for interactions
✅ Use test data from fixtures
✅ Add logging with helpers
✅ Follow AAA pattern (Arrange-Act-Assert)
✅ Use meaningful test names
❌ Don't access page locators directly
❌ Don't hard-code values
❌ Don't have multiple assertions per test

### In Fixtures:
✅ Store all test data
✅ Use meaningful key names
✅ Keep data organized by category
❌ Don't include logic
❌ Don't use test-specific calculations

### In Helpers:
✅ Implement reusable functions
✅ Keep functions focused
✅ Add comprehensive logging
✅ Handle errors gracefully
❌ Don't include page logic
❌ Don't make assertions

---

## Adding New Tests

### Step 1: Create Test File
```javascript
// tests/4_new_feature.spec.js
import { test } from '@playwright/test';
import { NewPage } from '../pages/NewPage.js';
import testData from '../fixtures/testData.json' with { type: 'json' };

test.describe('New Feature Tests', () => {
  // Your tests
});
```

### Step 2: Create Page Object (if needed)
```javascript
// pages/NewPage.js
import { BasePage } from './BasePage.js';

export class NewPage extends BasePage {
  // Selectors
  element1 = '[data-test="element"]';
  
  // Methods
  async interact() {
    // Implementation
  }
}
```

### Step 3: Add Test Data (if needed)
```json
// Add to fixtures/testData.json
{
  "newFeature": {
    "data1": "value1"
  }
}
```

### Step 4: Add NPM Script (Optional)
```json
// In package.json scripts
"test:newfeature": "playwright test 4_new_feature.spec.js"
```

---

## Troubleshooting

### Finding Elements
1. Use Playwright Inspector: `npm run test:debug`
2. Check selectors in page object
3. Use DevTools in browser
4. Verify selector syntax

### Test Failures
1. Check logs with `logInfo()`
2. Use `--debug` mode
3. Take screenshots on failure
4. Review trace files in reports

### Performance Issues
1. Reduce parallel workers
2. Add explicit waits
3. Optimize selector specificity
4. Use baseURL in config

---

## Summary Table

| File | Purpose | Responsibility |
|------|---------|-----------------|
| **Page Object** | Encapsulate UI | Selectors & interactions |
| **Test File** | Define tests | Test logic & assertions |
| **BasePage** | Common functions | Shared methods |
| **Helpers** | Utilities | Reusable functions |
| **testData.json** | Test data | Configuration values |
| **playwright.config.js** | Framework config | Test execution settings |
| **package.json** | Project config | Dependencies & scripts |

---

For more details, see:
- [README.md](README.md) - Quick start guide
- [POM_GUIDE.md](POM_GUIDE.md) - Detailed POM patterns
- [framework.md](framework.md) - Framework guidelines

