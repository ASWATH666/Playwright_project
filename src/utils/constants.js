const ROUTES = {
  home: 'index.php?route=common/home',
  cart: 'index.php?route=checkout/cart',
};

const MESSAGES = {
  registerSuccess: 'Your Account Has Been Created!',
  logoutHeading: 'Account Logout',
  noSearchResult: 'There is no product that matches the search criteria.',
  cartEmpty: 'Your shopping cart is empty!',
  addedToCart: (productName) => `Success: You have added ${productName}`,
};

const WAIT_BETWEEN_TESTS = 2000;

module.exports = { ROUTES, MESSAGES, WAIT_BETWEEN_TESTS };
