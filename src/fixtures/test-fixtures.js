const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { RegisterPage } = require('../pages/RegisterPage');
const { LoginPage } = require('../pages/LoginPage');
const { ProductPage } = require('../pages/ProductPage');
const { CartPage } = require('../pages/CartPage');
const { WAIT_BETWEEN_TESTS } = require('../utils/constants');

const test = base.test.extend({
  waitAfterEachTest: [async ({ page }, use) => {
    await use();
    await page.waitForTimeout(WAIT_BETWEEN_TESTS);
  }, { auto: true }],
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

const expect = base.expect;

module.exports = { test, expect };
