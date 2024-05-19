import {
  Box,
  Stack,
  Drawer,
  useTheme,
  Typography,
  Button,
  Divider,
} from "@mui/material";

import { NAV } from "@app/configs";
import Scrollbar from "@app/components/scrollbar/Scrollbar";
import NavSectionVertical from "@app/components/nav-section/vertical/NavSectionVertical";
import { navConfig, navConfig2 } from "./config-navigation";
import useResponsive from "@app/components/hooks/use-responsive";
// import { UploadAvatar } from "@app/components/upload";
import { Strings } from "@app/constants";
import { SvgColor } from "@app/components/svg-color";
import { useLocation } from "react-router";

// ----------------------------------------------------------------------

export default function NavVertical({ openNav, onCloseNav }) {
  const theme = useTheme();

  const isMobile = useResponsive("down", "sm");
  const { pathname } = useLocation();

  const isDashboard = pathname.includes("/stepbar");

  const renderContent = (
    <Stack>
      {isDashboard ? (
        <Scrollbar
          sx={{
            height: "100vh",
            "& .simplebar-content": {
              height: "100vh",
              display: "flex",
              flexDirection: "column",
            },
          }}
        >
          <Stack sx={{ mx: 2, my: 1.75, flexGrow: 1 }}>
            <NavSectionVertical sx={{ flexGrow: 1 }} data={navConfig2} />
          </Stack>
        </Scrollbar>
      ) : (
        <Scrollbar
          sx={{
            height: "100vh",
            "& .simplebar-content": {
              height: "100vh",
              display: "flex",
              flexDirection: "column",
            },
          }}
        >
          <Stack sx={{ mx: 2, my: 1.75, flexGrow: 1 }}>
            <NavSectionVertical sx={{ flexGrow: 1 }} data={navConfig} />
          </Stack>
        </Scrollbar>
      )}
    </Stack>
  );
  return (
    <Box
      component="nav"
      sx={{
        width: { lg: NAV.W_DASHBOARD },
      }}
    >
      <Drawer
        anchor="left"
        open={openNav}
        onClose={onCloseNav}
        variant={isMobile ? "temporary" : "permanent"}
        PaperProps={{
          sx: {
            zIndex: 0,
            width: NAV.W_DASHBOARD,
            bgcolor: "#fff",
            borderRightStyle: "dashed",
            position: "relative",
            display: openNav || !isMobile ? "visible" : "none",
          },
        }}
      >
        {renderContent}
      </Drawer>
    </Box>
  );
}
