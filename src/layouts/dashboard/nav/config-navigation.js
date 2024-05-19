import { PATH_DASH, PATH_PROFILE } from "@app/routes/paths";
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
  }
];
const navConfig2 = [
  // // Order Received
  // {
  //   title: Strings.page_title.orderReceived,
  //   path: PATH_DASH.orderReceived,
  //   icon: ICONS.orderReceived,
  // },
  // // My Purchase
  // {
  //   title: Strings.page_title.myPurchases,
  //   path: PATH_DASH.myPurchases,
  //   icon: ICONS.myPurchases,
  // },
];

export { navConfig, navConfig2 };
