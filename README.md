# Bank Dice Game Test Suite (Playwright)

This is an automation test suite for the **Bank Dice Game**, a web application, built using Playwright. It enables automated testing of the application's functionality across different browsers.

---

## Prerequisites

Before running the test suite, ensure you have the following installed:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)
- Supported browsers (Playwright can handle this automatically)

---

## Setup Instructions

### Clone the Repository

```bash
git clone https://github.com/yourusername/bank-dice-game-playwright.git
cd bank-game-test-suite-playwright
```

### Install Dependencies

Install the necessary Node.js packages:

```bash
npm install
```

### Configure Environment

- No additional environment setup is typically required.
- You can customize test configurations in the `playwright.config.js` file if needed.

---

## Running Tests

### Run All Tests

Execute the test suite with:

```bash
npx playwright test
```

### Run Tests for Specific Browsers

Playwright supports Chromium, Firefox, and WebKit. To run tests on a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

You can also run tests on all supported browsers:

```bash
npx playwright test --project=chromium --project=firefox --project=webkit
```

### Run Specific Tests or Tags

Use test filters to run specific tests or scenarios:

```bash
npx playwright test path/to/testfile.spec.js
```

---

## Test Structure

- **Tests:** Located in the `tests/` directory, written in JavaScript or TypeScript.
- **Configurations:** `playwright.config.js` for browser and other settings.

---

## Reports and Artifacts

- Test results are displayed in the console.
- Detailed HTML reports can be generated with:

```bash
npx playwright show-report
```

- Screenshots and videos of test runs are saved in the `test-results/` directory by default.

---

## Troubleshooting

- Ensure Node.js is installed correctly.
- Clear any cached dependencies with `rm -rf node_modules` and reinstall if needed.
- Verify browser installations if tests fail to launch browsers.
