const { logger } = require('../lib/logger');

class Header {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = page.locator('a[title="My Account"]');
    this.registerLink = page.locator('.dropdown-menu-right').getByRole('link', { name: 'Register' });
    this.loginLink = page.locator('.dropdown-menu-right').getByRole('link', { name: 'Login' });
    this.logoutLink = page.locator('.dropdown-menu-right').getByRole('link', { name: 'Logout' });
    this.searchBox = page.locator('input[name="search"]');
    this.searchButton = page.locator('#search button');
  }

  async goToRegisterPage() {
    logger.info('Opening the Register page');
    await this.myAccountMenu.click();
    await this.registerLink.click();
  }

  async goToLoginPage() {
    logger.info('Opening the Login page');
    await this.myAccountMenu.click();
    await this.loginLink.click();
  }

  async logout() {
    logger.info('Logging out');
    await this.myAccountMenu.click();
    await this.logoutLink.click();
  }

  async search(productName) {
    logger.info(`Searching for "${productName}"`);
    await this.searchBox.fill(productName);
    await this.searchButton.click();
  }
}

module.exports = { Header };
