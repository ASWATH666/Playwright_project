const { BasePage } = require('./BasePage');
const { logger } = require('../lib/logger');
const { MESSAGES } = require('../utils/constants');

class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.resultNames = page.locator('.product-layout .caption h4 a');
    this.noResultMessage = page.getByText(MESSAGES.noSearchResult);
    this.productTitle = page.locator('#content h1');
    this.quantityInput = page.locator('#input-quantity');
    this.addToCartButton = page.locator('#button-cart');
    this.successAlert = page.locator('.alert-success');
  }

  async openProduct(productName) {
    logger.info(`Opening product: ${productName}`);
    await this.click(this.resultNames.getByText(productName, { exact: true }));
  }

  async setQuantity(quantity) {
    await this.type(this.quantityInput, quantity);
  }

  async addToCart() {
    logger.info('Adding the product to the cart');
    await this.click(this.addToCartButton);
  }

  async searchAndAddToCart(productName) {
    await this.header.search(productName);
    await this.openProduct(productName);
    await this.addToCart();
  }
}

module.exports = { ProductPage };
