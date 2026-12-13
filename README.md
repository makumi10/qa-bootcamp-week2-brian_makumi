# QA Bootcamp Week 2: Toolshop tests

This repository contains my Week 2 QA bootcamp work. I use TypeScript and Playwright to test the Practice Software Testing Toolshop website and its public REST API. The project includes UI tests, API tests, a page object, and a flakiness exercise.

## What you need

Install these before setting up the project:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) LTS, which includes npm
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor

## Clone and install

Clone the repository and enter the project folder:

```bash
git clone https://github.com/makumi10/qa-bootcamp-week2-brian_makumi.git
cd qa-bootcamp-week2-brian_makumi
```

Install the locked project dependencies and Playwright's Chromium browser:

```bash
npm ci
npx playwright install chromium
```

## Set up the environment file

Copy `.env.example` to `.env`.

In Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux:

```bash
cp .env.example .env
```

The example file sets `TOOLSHOP_URL` to the website and `TOOLSHOP_API_URL` to the API. The default values work for this project. The `.env` file is ignored by Git and should not be committed.

## Check the setup

Run the API connectivity check:

```bash
npm run check
```

The script sends a GET request to `/products`. A working setup prints the Node.js version, the HTTP status, a product count, and `PASS`. This check needs an internet connection and the `TOOLSHOP_API_URL` value in `.env`.

## Run the tests

Run the Playwright tests:

```bash
npm test
```

The tests use the public demo website and API, so a network issue or a change to the demo site can affect a run. The flakiness drill includes an intentionally unfixed test. It uses a fixed 500 ms wait while the page changes its status after a random delay. That test can fail by design, so a failed full run may come from the drill rather than the regular UI or API tests.

To run the main search test, cart API test, or either drill on its own, use:

```bash
npx playwright test tests/c1-search-by-name.spec.ts
npx playwright test tests/c4-add-to-cart.spec.ts
npx playwright test tests/drill/flakydrill.spec.ts --repeat-each=20
npx playwright test tests/drill/flakydrillfixed.spec.ts --repeat-each=20
```

The first drill command repeats the test that uses the fixed wait. The second repeats the version that waits for the expected text with Playwright's retrying assertion. Compare the pass/fail counts to see the difference. These counts can vary between runs because the local demo page uses a random delay.

Other useful commands:

```bash
# Run one test file
npx playwright test tests/products.spec.ts

# Run all tests and show each test result
npx playwright test --reporter=list

# Open the HTML report after a test run, if one was generated
npx playwright show-report
```

## What the tests cover

- Search for products by name and check the displayed results.
- Sort products by price.
- Add a product to a cart and check the cart details.
- Check the product-list API response and cart API behaviour.
- Check the invalid-login response shown by the website.
- Compare a fixed-wait test with a retrying text assertion in a local flakiness drill.

The suite covers selected practice scenarios. It does not test every feature of the Toolshop website or API.

## Project files

| Path | Purpose |
| --- | --- |
| `tests/` | Playwright UI and API test files. |
| `tests/drill/` | Local page and tests used for the flakiness exercise. |
| `pages/homepage.ts` | Page object containing shared website locators and actions. |
| `features/cart.feature` | Gherkin description of cart behaviour; it is not a Playwright test. |
| `src/profile-validator.ts` | TypeScript profile-validation exercise from the bootcamp. |
| `scripts/check.ts` | Setup script run by `npm run check`. |
| `playwright.config.ts` | Playwright settings, including the Chromium project and website base URL. |
| `.env.example` | Example website and API URLs used by the project. |

## Troubleshooting

If Playwright reports that Chromium is missing, run:

```bash
npx playwright install chromium
```

If `npm run check` reports that `TOOLSHOP_API_URL` is missing, make sure `.env` exists and was copied from `.env.example`. If the request does not reach the API, check your internet connection and try again later.