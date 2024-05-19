import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box, IconButton, Stack } from "@mui/material";
import { Helmet } from "react-helmet-async";

import Main from "./Main";
import NavVertical from "./nav/NavVertical";
import { Iconify } from "@app/components";
import { MenuIconStyled } from "./style";

// ----------------------------------------------------------------------

export default function DashboardLayout() {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setDrawerOpen(!isDrawerOpen);
  };

  const renderNavVertical = (
    <NavVertical openNav={isDrawerOpen} onCloseNav={toggleDrawer} />
  );

  return (
    <>
      <Box
        sx={{
          display: "flex",
        }}
      >
        {renderNavVertical}

        <Main>
          <Helmet>
            <title>DailyNeeds</title>
          </Helmet>
          <Outlet />
        </Main>
      </Box>
    </>
  );
}
