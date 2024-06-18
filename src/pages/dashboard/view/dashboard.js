import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Stack, Typography } from "@mui/material";

import { AppSections } from "@app/constants";
import { setAppSection } from "@app/redux/slices";
import useResponsive from "@app/components/hooks/use-responsive";

import TopCards from "./top-cards";
import BillsOrders from "./bills-orders";
import OrderSummary from "./order-summary";
import LatestCustomers from "./latest-customers";

const Dashboard = () => {
  const dispatch = useDispatch();
  const isResponsive = useResponsive("down", "lg");

  const cardsList = [
    {
      cardName: "ORDERS",
      numbers: 3459,
      icon: "heroicons:shopping-cart",
      buttonName: "Orders",
    },
    {
      cardName: "PRODUCTS",
      numbers: 59,
      icon: "ph:cube",
      buttonName: "Products",
    },
    {
      cardName: "TRANSACTIONS",
      numbers: 1289,
      icon: "heroicons:credit-card",
      buttonName: "Invoices",
    },
  ];

  const chartData = [
    { name: "group A", series1: 4, series2: 1 },
    { name: "group B", series1: 3, series2: 6 },
    { name: "group C", series1: 5, series2: 3 },
    { name: "group D", series1: 7, series2: 5 },
    { name: "group E", series1: 4, series2: 10 },
    { name: "group F", series1: 6, series2: 5 },
    { name: "group G", series1: 5, series2: 3 },
    { name: "group H  ", series1: 6, series2: 5 },
  ];

  useEffect(() => {
    dispatch(setAppSection(AppSections.mainSection));
  }, [dispatch]);

  return (
    <Stack m={3}>
      <Typography variant="h4" letterSpacing={1}>
        Reports
      </Typography>
      <Stack
        flexDirection={"row"}
        flexWrap="wrap"
        justifyContent="space-between"
      >
        {cardsList.map((item, index) => {
          return <TopCards key={index} card={item} />;
        })}
      </Stack>

      <BillsOrders chartData={chartData} />
      <Stack
        flexDirection={isResponsive ? "column" : "row"}
        justifyContent="space-between"
        // alignItems="center"
      >
        <OrderSummary />
        <LatestCustomers />
      </Stack>
    </Stack>
  );
};

export { Dashboard };
