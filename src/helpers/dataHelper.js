const users = require('../data/users.json');

function createUniqueEmail(prefix = 'aswath') {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}@gmail.com`;
}

function createNewUser() {
  return { ...users.newUser, email: createUniqueEmail() };
}

module.exports = { createUniqueEmail, createNewUser };
