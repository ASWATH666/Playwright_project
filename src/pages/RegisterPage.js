const { BasePage } = require('./BasePage');
const { logger } = require('../lib/logger');
const { MESSAGES } = require('../utils/constants');

class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.firstNameInput = page.locator('#input-firstname');
    this.lastNameInput = page.locator('#input-lastname');
    this.emailInput = page.locator('#input-email');
    this.telephoneInput = page.locator('#input-telephone');
    this.passwordInput = page.locator('#input-password');
    this.confirmPasswordInput = page.locator('#input-confirm');
    this.subscribeYesRadio = page.locator('input[name="newsletter"][value="1"]');
    this.subscribeNoRadio = page.locator('input[name="newsletter"][value="0"]');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.continueButton = page.locator('input[value="Continue"]');
    this.successHeading = page.getByRole('heading', { name: MESSAGES.registerSuccess });
  }

  async registerNewUser(user) {
    logger.info(`Registering a new account with email: ${user.email}`);
    await this.type(this.firstNameInput, user.firstName);
    await this.type(this.lastNameInput, user.lastName);
    await this.type(this.emailInput, user.email);
    await this.type(this.telephoneInput, user.telephone);
    await this.type(this.passwordInput, user.password);
    await this.type(this.confirmPasswordInput, user.password);

    if (user.subscribe === 'Yes') {
      await this.click(this.subscribeYesRadio);
    } else {
      await this.click(this.subscribeNoRadio);
    }

    await this.click(this.privacyPolicyCheckbox);
    await this.click(this.continueButton);
  }
}

module.exports = { RegisterPage };
