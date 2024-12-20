/* eslint-disable no-unused-vars */
import * as Configs from "@app/configs";
import { Navigate, Outlet, useRoutes } from "react-router-dom";

import { PATH_AUTH, PATH_DASH } from "./paths";
import { AuthGuard, UserGuard } from "@app/guard";

// Pages
import { ForgetPassword, Login, ResetPassword, SignUp } from "@app/pages/auth";
import TopNavBar from "@app/layouts/appBar/top-bar/top-nav-bar";
import DashboardLayout from "@app/layouts/dashboard/DashboardLayout";
import { Dashboard } from "@app/pages/dashboard";
import { Sales } from "@app/pages/sales";
import { CustomersList, CustomersSummary } from "@app/pages/customers";
import { OrdersList, OrdersSummary } from "@app/pages/orders";
import { ProductsList } from "@app/pages/products";
import { GeneralSettings } from "@app/pages/account";
import {
  OrganizationGeneralSettings,
  OrganizationTabs,
} from "@app/pages/organization";
import { Team } from "@app/pages/organization";

// ----------------------------------------------------------------------

export function Router() {
  return useRoutes([
    {
      path: "/",
      element: (
        <AuthGuard>
          <Navigate to={Configs.PATH_AFTER_LOGIN} />
        </AuthGuard>
      ),
    },
    {
      path: "/",
      element: (
        <UserGuard>
          <Outlet />
        </UserGuard>
      ),
      children: [
        {
          path: PATH_AUTH.login,
          element: <Login />,
        },
        {
          path: PATH_AUTH.createAccount,
          element: <SignUp />,
        },
        {
          path: PATH_AUTH.forgotPassword,
          element: <ForgetPassword />,
        },
        {
          path: PATH_AUTH.resetPassword,
          element: <ResetPassword />,
        },
      ],
    },
    {
      path: PATH_DASH.root,
      element: (
        <AuthGuard>
          <TopNavBar />
        </AuthGuard>
      ),
      children: [
        {
          path: PATH_DASH.sidebar,
          element: <DashboardLayout />,
          children: [
            {
              path: PATH_DASH.dashboard,
              element: <Dashboard />,
            },
            {
              path: PATH_DASH.sales,
              element: <Sales />,
            },
            {
              path: PATH_DASH.customersList,
              element: <CustomersList />,
            },
            {
              path: PATH_DASH.customersSummary,
              element: <CustomersSummary />,
            },
            {
              path: PATH_DASH.ordersList,
              element: <OrdersList />,
            },
            {
              path: PATH_DASH.ordersSummary,
              element: <OrdersSummary />,
            },
            {
              path: PATH_DASH.productsList,
              element: <ProductsList />,
            },
            {
              path: PATH_DASH.generalSettings,
              element: <GeneralSettings />,
            },
            {
              path: PATH_DASH.organization,
              element: <OrganizationTabs />,
              children: [
                {
                  path: PATH_DASH.organizationSettings,
                  element: <OrganizationGeneralSettings />,
                },
                {
                  path: PATH_DASH.team,
                  element: <Team />,
                },
              ],
            },
          ],
        },
      ],
    },
  ]);
}
