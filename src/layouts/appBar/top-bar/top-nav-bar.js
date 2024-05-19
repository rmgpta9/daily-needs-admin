import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { Link, useLocation } from "react-router-dom";

import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router";
import navConfig from "../config-navigation";
import { Iconify } from "@app/components";
import Main from "../Main";
import ProfileSettingMenu from "./profile-setting-menu";
import ListOnIconClick from "./list-on-icon-click";
import { Stack, useTheme } from "@mui/material";
import NavVertical from "@app/layouts/dashboard/nav/NavVertical";

const pages = navConfig;

function TopNavBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const location = useLocation();
  const theme = useTheme();

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <>
      <AppBar
        position="sticky"
        sx={{ backgroundColor: "#ffff", color: "black" }}
      >
        {/* ------------------------ Page Title ---------------------*/}
        <Helmet>
          <title>Daily Needs</title>
        </Helmet>

        <Container maxWidth="xxl" sx={{ backgroundColor: "rgb(16, 24, 40)" }}>
          <Toolbar disableGutters>
            {/* ------------ IconButton -----------*/}
            <Box sx={{ flexGrow: 1, display: { xs: "flex", sm: "none" } }}>
              <IconButton onClick={handleOpenNavMenu}>
                <Iconify icon={"oi:menu"} />
              </IconButton>

              {/* ------------ page list on Icon click -------------*/}
              <NavVertical
                openNav={anchorElNav}
                onCloseNav={handleCloseNavMenu}
              />
            </Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
              }}
            >
              {/* -------------------Logo----------------- */}
              <Typography
                variant="h4"
                noWrap
                component="a"
                href="#app-bar-with-responsive-menu"
                sx={{
                  mr: 2,
                  display: "flex",
                  fontWeight: 700,
                  letterSpacing: ".3rem",
                  color: theme.palette.primary.dark,
                  textDecoration: "none",
                  borderRight: "1.5px solid grey",
                }}
              >
                DN
              </Typography>

              {/* ---------------------- Avatar ------------------------*/}
              <ProfileSettingMenu />
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Outlet />
    </>
  );
}
export default TopNavBar;
