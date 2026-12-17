const { Header } = require('../components/Header');
const { ROUTES } = require('../utils/constants');

class BasePage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
  }

  async open(path = ROUTES.home) {
    await this.page.goto(path);
  }

  async type(element, text) {
    await element.fill(text);
  }

  async click(element) {
    await element.click();
  }
}

module.exports = { BasePage };
