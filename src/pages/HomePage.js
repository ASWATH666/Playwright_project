const { BasePage } = require('./BasePage');
const { ROUTES } = require('../utils/constants');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async openHomePage() {
    await this.open(ROUTES.home);
  }
}

module.exports = { HomePage };
