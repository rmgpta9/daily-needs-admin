import { useState } from "react";
import { Button, Stack, Typography } from "@mui/material";

import useResponsive from "@app/components/hooks/use-responsive";
import BasicTabs from "@app/layouts/appBar/tab-view";
import { Iconify, SearchBar } from "@app/components";
import { Strings } from "@app/constants";

import TableView from "./table-view";
import AddItemPopup from "./add-item-popup";
import ProductsOverview from "./products-overview";

const ProductsList = () => {
  const isResponsive = useResponsive("down", "lg");
  const productOverViewData = [
    {
      type: "TOTAL STOCK",
      value: "5,000",
      icon: "mdi:tick-circle-outline",
      iconColor: "rgb(16, 185, 129)",
    },
    {
      type: "OUT OF STOCK ITEMS",
      value: "15",
      icon: "system-uicons:cross-circle",
      iconColor: "rgb(247, 144, 9)",
    },
    {
      type: "RETAIL VALUE",
      value: "$25,200.00",
      icon: "f7:money-dollar-circle",
      iconColor: "rgb(16, 185, 129)",
    },
    {
      type: "UNRELAIZED PROFIT",
      value: "$8,250.00",
      icon: "heroicons:shopping-cart",
      iconColor: "rgb(240, 68, 56)",
    },
  ];
  const tabs = ["All", "Published", "Draft", "Archived"];

  const [value, setValue] = useState(0);
  return (
    <Stack m={3}>
      <Stack
        flexDirection="row"
        justifyContent="space-between"
        alignItems="center"
      >
        <Typography variant="h4" letterSpacing={1}>
          {Strings.page_title.products}
        </Typography>
        <Button variant="contained">
          <Iconify icon={"codicon:add"} sx={{ marginRight: "10px" }} />
          {Strings.button.addItem}
        </Button>
      </Stack>

      <Stack
        sx={{
          width: "100%",
          boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
          borderRadius: "10px",
          mt: 4,
          flexWrap: isResponsive ? "wrap" : "nowrap",
        }}
        flexDirection="row"
        alignItems="center"
        justifyContent="space-evenly"
      >
        {productOverViewData.map((data, index) => {
          return <ProductsOverview key={index} data={data} />;
        })}
      </Stack>
      <Stack
        sx={{
          background: "#fff",
          borderRadius: "10px",
          mt: 4,
          boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        }}
      >
        <BasicTabs tabValue={(value) => setValue(value)} tabs={tabs} />
        <SearchBar sx={{ marginTop: 3, pl: 3, pr: 3 }} />

        {value === 0 && (
          <Stack>
            <TableView />
          </Stack>
        )}
        {value === 1 && <Stack>hello</Stack>}
        {value === 2 && <Stack>hello</Stack>}
        {value === 3 && <Stack>hello</Stack>}
      </Stack>
      <AddItemPopup open={false} />
    </Stack>
  );
};

export { ProductsList };
