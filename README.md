# Playwright Test Automation – Tutorialsninja Demo Shop

End-to-end tests for https://tutorialsninja.com/demo/ written with **Playwright + JavaScript**.
This project was migrated from the Selenium + Java + TestNG project `selenium-tests`.

## Quick start

```bash
npm install
npx playwright install
npm test
npm run test:smoke
npm run test:regression
npm run test:headed
npm run test:ui
npm run test:firefox
npm run report
```

Settings such as the website address are in `.env` (copy `.env.example` to `.env`).

## Folder structure

```
playwright_final_project/
├── package.json
├── playwright.config.js
├── .env / .env.example
├── src/
│   ├── pages/
│   │   ├── BasePage.js
│   │   ├── HomePage.js
│   │   ├── RegisterPage.js
│   │   ├── LoginPage.js
│   │   ├── ProductPage.js
│   │   └── CartPage.js
│   ├── components/
│   │   └── Header.js
│   ├── fixtures/
│   │   └── test-fixtures.js
│   ├── helpers/
│   │   └── dataHelper.js
│   ├── lib/
│   │   └── logger.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── enums.js
│   └── data/
│       ├── loginData.json
│       ├── users.json
│       └── products.json
├── tests/
│   └── e2e/
├── test-results/
└── reports/
```

## How to write a new test

```js
const { test, expect } = require('../../src/fixtures/test-fixtures');

test('my new test', { tag: '@smoke' }, async ({ homePage, productPage }) => {
  await homePage.openHomePage();
  await productPage.header.search('iMac');
  await expect(productPage.resultNames.first()).toBeVisible();
});
```

## Selenium → Playwright mapping

| Selenium project                           | Playwright project                                  |
|--------------------------------------------|-----------------------------------------------------|
| `driverfactory.java`                       | `projects` in `playwright.config.js`                |
| `basetest.java` (setup/teardown)           | built in – Playwright opens/closes the browser      |
| `homepage.java` wait helpers               | `BasePage.js` (Playwright waits automatically)      |
| `@FindBy` + `PageFactory`                  | `Locator` fields in each page class                 |
| `config.properties` + `ConfigReader`       | `.env` + `playwright.config.js`                     |
| Excel + `Dataproviderclass` + `Excelutils` | `src/data/loginData.json` + a loop in the test      |
| ExtentReports + `TestListener` screenshots | HTML report + `screenshot: 'only-on-failure'`       |
| Log4j2                                     | `src/lib/logger.js`                                 |
| TestNG groups (`smoke`, `regression`, ...) | tags (`@smoke`, `@regression`, ...) + `--grep`      |
| `testng-smoke.xml`                         | `npm run test:smoke`                                |
| `dependsOnMethods` cart tests              | independent tests sharing a `beforeEach`            |
