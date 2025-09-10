
# Playwright Automation Framework

This project uses Playwright with a Page Object Model (POM) structure for maintainable and scalable test automation.

## Getting Started

- Run tests: `npx playwright test`
- Run tests in UI mode: `npx playwright test --ui`
- Run tests in debug mode: `npx playwright test --debug`

## Project Structure
- `tests/` - End-to-end test files (use POM classes)
- `pages/` - Page Object Model classes (LoginPage, ShopPage, CartPage, CheckoutPage)
- `utils/` - Utilities and helpers (e.g., test data)
- `playwright.config.ts` - Playwright configuration (runs tests in Chrome only)

## Usage Example
See `tests/add-iphone-x-to-cart.spec.ts` for a sample test using the POM classes and test data from `utils/testData.ts`.

## Documentation
See [Playwright Docs](https://playwright.dev/docs/intro) for more information.
