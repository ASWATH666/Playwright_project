const { test, expect } = require('../../src/fixtures/test-fixtures');
const { createNewUser } = require('../../src/helpers/dataHelper');
const { Tag } = require('../../src/utils/enums');

test.describe('Register', () => {
  test('register a new account', { tag: [Tag.Smoke, Tag.Regression, Tag.Register] }, async ({ homePage, registerPage }) => {
    const user = createNewUser();

    await homePage.openHomePage();
    await homePage.header.goToRegisterPage();
    await registerPage.registerNewUser(user);

    await expect(registerPage.successHeading).toBeVisible();
  });
});
