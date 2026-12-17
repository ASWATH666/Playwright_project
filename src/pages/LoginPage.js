const { BasePage } = require('./BasePage');
const { logger } = require('../lib/logger');
const { MESSAGES } = require('../utils/constants');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = page.locator('#input-email');
    this.passwordInput = page.locator('#input-password');
    this.loginButton = page.locator('input[value="Login"]');
    this.errorAlert = page.locator('.alert-danger');
    this.changePasswordLink = page.getByRole('link', { name: 'Change your password' });
    this.logoutHeading = page.getByRole('heading', { name: MESSAGES.logoutHeading });
  }

  async login(email, password) {
    logger.info(`Logging in with email: ${email}`);
    await this.type(this.emailInput, email);
    await this.type(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}

module.exports = { LoginPage };
