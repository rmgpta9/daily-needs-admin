// ----------------------------------------------------------------------

function path(root, subLink) {
  return `${root}${subLink}`;
}

const ROOTS_AUTH = "/auth";
const ROOTS_DASH = "/dash";

// ----------------------------------------------------------------------

export const PATH_AUTH = {
  login: path(ROOTS_AUTH, "/login"),
  createAccount: path(ROOTS_AUTH, "/createAccount"),
  forgotPassword: path(ROOTS_AUTH, "/forgotPassword"),
  resetPassword: path(ROOTS_AUTH, "/resetPassword"),
  verifyAccount: path(ROOTS_AUTH, "/verifyAccount"),
  profileSetup: path(ROOTS_AUTH, "/profileSetup"),
};

export const PATH_DASH = {
  root: ROOTS_DASH,
  sidebar: path(ROOTS_DASH, "/sidebar"),

  dashboard: path(ROOTS_DASH, "/sidebar/overview"),

  sales: path(ROOTS_DASH, "/sidebar/sales"),

  customers: path(ROOTS_DASH, "/sidebar/customers"),
  customersList: path(ROOTS_DASH, "/sidebar/customers/customersList"),
  customersSummary: path(ROOTS_DASH, "/sidebar/customers/customersSummary"),

  orders: path(ROOTS_DASH, "/sidebar/orders"),
  ordersList: path(ROOTS_DASH, "/sidebar/orders/ordersList"),
  ordersSummary: path(ROOTS_DASH, "/sidebar/orders/ordersSummary"),

  products: path(ROOTS_DASH, "/sidebar/products"),
  productsList: path(ROOTS_DASH, "/sidebar/products/productsList"),

  account: path(ROOTS_DASH, "/sidebar/account"),
  generalSettings: path(ROOTS_DASH, "/sidebar/account/generalSettings"),

  organization: path(ROOTS_DASH, "/sidebar/organization"),
  organizationSettings: path(ROOTS_DASH, "/sidebar/organization/organizationSettings"),
  team: path(ROOTS_DASH, "/sidebar/organization/team"),
};
