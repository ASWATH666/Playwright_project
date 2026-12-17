const { BasePage } = require('./BasePage');
const { logger } = require('../lib/logger');
const { MESSAGES, ROUTES } = require('../utils/constants');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.productNames = page.locator('#content form table tbody td.text-left a');
    this.removeButtons = page.locator('#content form button.btn-danger');
    this.emptyCartMessage = page.locator('#content').getByText(MESSAGES.cartEmpty);
  }

  async openCart() {
    logger.info('Opening the shopping cart');
    await this.open(ROUTES.cart);
  }

  async removeFirstItem() {
    logger.info('Removing the first item from the cart');
    await this.click(this.removeButtons.first());
  }
}

module.exports = { CartPage };
