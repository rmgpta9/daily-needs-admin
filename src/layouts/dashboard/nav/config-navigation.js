import { PATH_DASH } from "@app/routes/paths";
import { Strings } from "@app/constants";
import { SvgColor } from "@app/components/svg-color";
// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor
    src={`/assets/icons/navbar/${name}.svg`}
    sx={{ width: 40, height: 24 }}
  />
);

const ICONS = {
  completedOrders: icon("ic_completedOrders"),
  profileSettings: icon("ic_profileSettings"),
  connectPrinter: icon("ic_connectPrinter"),
  manageSavedCards: icon("ic_manageSavedCards"),
  myItems: icon("ic_myItems"),
  changePrices: icon("ic_changePrices"),
  changeInventory: icon("ic_changeInventory"),
  myAddresses: icon("ic_myAddresses"),
  orderReceived: icon("ic_orderRecieved"),
  myPurchases: icon("ic_myPurchases"),
};

const navConfig = [
  // Overview
  {
    title: Strings.page_title.overview,
    path: PATH_DASH.dashboard,
    // icon: ICONS.completedOrders,
  },

  // Sales
  {
    title: Strings.page_title.sales,
    path: PATH_DASH.sales,
    // icon: ICONS.completedOrders,
  },

  // Customers
  {
    title: Strings.page_title.customers,
    path: PATH_DASH.customers,
    // icon: ICONS.profileSettings,
    children: [
      {
        title: Strings.page_title.list,
        path: PATH_DASH.customersList,
      },
      {
        title: Strings.page_title.summary,
        path: PATH_DASH.customersSummary,
      },
    ],
  },
  // Orders
  {
    title: Strings.page_title.orders,
    path: PATH_DASH.orders,
    // icon: ICONS.profileSettings,
    children: [
      {
        title: Strings.page_title.list,
        path: PATH_DASH.ordersList,
      },
      {
        title: Strings.page_title.summary,
        path: PATH_DASH.ordersSummary,
      },
    ],
  },
  // Products
  {
    title: Strings.page_title.products,
    path: PATH_DASH.products,
    // icon: ICONS.profileSettings,
    children: [
      {
        title: Strings.page_title.list,
        path: PATH_DASH.productsList,
      },
    ],
  },

  // Account
  {
    title: Strings.page_title.account,
    path: PATH_DASH.account,
    // icon: ICONS.profileSettings,
    children: [
      {
        title: Strings.page_title.generalSettings,
        path: PATH_DASH.generalSettings,
      },
    ],
  },
  // Organization
  {
    title: Strings.page_title.organization,
    path: PATH_DASH.organization,
    // icon: ICONS.profileSettings,
    children: [
      {
        title: Strings.page_title.generalSettings,
        path: PATH_DASH.organizationSettings,
      },
      {
        title: Strings.page_title.team,
        path: PATH_DASH.team,
      },
    ],
  },
];


const navConfig2 = [
];

export { navConfig, navConfig2 };
