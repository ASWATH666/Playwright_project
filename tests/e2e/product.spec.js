const { test, expect } = require('../../src/fixtures/test-fixtures');
const products = require('../../src/data/products.json');
const { Tag } = require('../../src/utils/enums');

test.describe('Product search', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.openHomePage();
  });

  test('search for an existing product shows it in the results', { tag: [Tag.Smoke, Tag.Product] }, async ({ productPage }) => {
    await productPage.header.search(products.existingProduct);

    await expect(productPage.resultNames.getByText(products.existingProduct, { exact: true })).toBeVisible();
  });

  test('search for a missing product shows the no-result message', { tag: [Tag.Regression, Tag.Product] }, async ({ productPage }) => {
    await productPage.header.search(products.missingProduct);

    await expect(productPage.noResultMessage).toBeVisible();
  });

  test('clicking a search result opens the correct product page', { tag: [Tag.Regression, Tag.Product] }, async ({ productPage }) => {
    await productPage.header.search(products.productToOpen);
    await productPage.openProduct(products.productToOpen);

    await expect(productPage.productTitle).toHaveText(products.productToOpen);
  });
});
