const { test, expect } = require('../../src/fixtures/test-fixtures');
const loginData = require('../../src/data/loginData.json');
const { LoginResult, Tag } = require('../../src/utils/enums');

test.describe('Login', () => {
  loginData.forEach((data, index) => {
    test(`login #${index + 1} with "${data.username}" should be ${data.expected}`,
      { tag: [Tag.Smoke, Tag.Regression, Tag.Login] },
      async ({ homePage, loginPage }) => {
        await homePage.openHomePage();
        await homePage.header.goToLoginPage();
        await loginPage.login(data.username, data.password);

        if (data.expected === LoginResult.Valid) {
          await expect(loginPage.changePasswordLink).toBeVisible();
          await loginPage.header.logout();
          await expect(loginPage.logoutHeading).toBeVisible();
        } else {
          await expect(loginPage.errorAlert).toBeVisible();
          await expect(loginPage.changePasswordLink).toBeHidden();
        }
      });
  });
});
