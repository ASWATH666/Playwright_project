const { test, expect } = require('../../src/fixtures/test-fixtures');
const products = require('../../src/data/products.json');
const { MESSAGES } = require('../../src/utils/constants');
const { Tag } = require('../../src/utils/enums');

test.describe('Cart', () => {
  const productName = products.productForCart;

  test.beforeEach(async ({ homePage, productPage }) => {
    await homePage.openHomePage();
    await productPage.searchAndAddToCart(productName);
  });

  test('adding a product shows a success message', { tag: [Tag.Smoke, Tag.Product, Tag.Cart] }, async ({ productPage }) => {
    await expect(productPage.successAlert).toContainText(MESSAGES.addedToCart(productName));
  });

  test('added product is listed in the cart', { tag: [Tag.Regression, Tag.Product, Tag.Cart] }, async ({ productPage, cartPage }) => {
    await expect(productPage.successAlert).toBeVisible();
    await cartPage.openCart();

    await expect(cartPage.productNames.getByText(productName, { exact: true })).toBeVisible();
  });

  test('removing the only product empties the cart', { tag: [Tag.Regression, Tag.Product, Tag.Cart] }, async ({ productPage, cartPage }) => {
    await expect(productPage.successAlert).toBeVisible();
    await cartPage.openCart();
    await cartPage.removeFirstItem();

    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
