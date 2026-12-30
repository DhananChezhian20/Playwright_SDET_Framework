# Playwright Senior SDET Automation Framework

A complete TypeScript and Playwright automation framework for the SauceDemo UI and Simple Books API. It uses Page Object Model, Playwright APIRequestContext, typed test data, Chrome/Firefox projects, parallel execution, failure screenshots, and Allure reporting.

## Technologies

- TypeScript
- Playwright Test
- Playwright APIRequestContext
- Page Object Model
- Chrome/Chromium and Firefox
- Allure Playwright reporter and Allure command line
- dotenv

## Project Structure

```text
Playwright_SDET_Framework/
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   └── checkout.spec.ts
│   └── api/
│       ├── books.spec.ts
│       └── orders.spec.ts
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   └── test.ts
├── utils/
│   ├── apiHelpers.ts
│   └── testData.ts
├── test-data/
│   └── credentials.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── README.md
├── .gitignore
└── .env.example
```

## Installation

Requirements: Node.js LTS and npm.

```powershell
cd C:\Users\babur\git\Playwright_SDET_Framework
npm install
```

Install Chromium and Firefox browsers:

```powershell
npx playwright install chromium firefox
```

On Windows, if browser dependencies or launch errors occur, use:

```powershell
npx playwright install-deps
```

Optional environment configuration:

```powershell
Copy-Item .env.example .env
```

The default UI URL is `https://www.saucedemo.com`. The default API URL is `https://simple-books-api.glitch.me`. The Glitch host redirects to the current Simple Books API host.

## UI Coverage

Login scenarios:

- Successful standard_user login
- Invalid username
- Invalid password
- Empty username/password
- Locked-out user
- Successful products-page navigation

Checkout scenario:

- Login as standard_user
- Add exactly one backpack
- Verify cart badge count
- Open cart and verify selected product
- Checkout and enter customer details
- Continue to overview
- Verify product, item total, tax, and total
- Finish and verify confirmation

UI tests use Playwright auto-waiting and meaningful assertions. Failure screenshots, traces, and videos are retained in `test-results/`.

## API Coverage

- GET `/status` health check
- GET `/books` all books
- GET `/books/1` single book
- POST `/api-clients/` dynamic client registration
- Dynamic Bearer token generation
- POST `/orders` create order
- PATCH `/orders/:orderId` update customer name
- DELETE `/orders/:orderId` delete order

The order lifecycle test registers a unique client, generates a token, creates an order, patches it, and deletes it. Unique client emails and customer names prevent parallel conflicts. Authentication tokens are never hardcoded.

## Run Tests

Run all projects:

```powershell
npm test
```

Run UI tests on Chrome and Firefox:

```powershell
npm run test:ui
```

Run API tests:

```powershell
npm run test:api
```

Run Chrome tests:

```powershell
npm run test:chrome
```

Run Firefox tests:

```powershell
npm run test:firefox
```

Run UI tests on a specific browser:

```powershell
npm run test:ui:chrome
npm run test:ui:firefox
```

Run all tests with four workers:

```powershell
npm run test:parallel
```

Run a specific test file:

```powershell
npx playwright test tests/ui/login.spec.ts --project=chromium
npx playwright test tests/api/orders.spec.ts --project=api
```

Run a specific test by title:

```powershell
npx playwright test --project=chromium -g "completes checkout"
```

## Parallel Execution

`fullyParallel: true` enables parallel test files and tests. Workers are controlled by Playwright. Use `--workers=N` for a fixed worker count:

```powershell
npx playwright test --workers=4
```

Tests are independent. API tests use unique emails and customer names. UI tests create fresh browser contexts and do not depend on execution order.

## TypeScript Compilation

```powershell
npm run compile
```

## Allure Reporting

Allure results are written to `allure-results/` during test execution.

Generate the report:

```powershell
npm run allure:generate
```

Open the report:

```powershell
npm run allure:open
```

The Allure command line is installed through `allure-commandline`, so no separate system Allure installation is required.

## Playwright HTML Report

The HTML report is generated in `playwright-report/`. Open it with:

```powershell
npx playwright show-report
```
