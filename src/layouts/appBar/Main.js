import { Box } from "@mui/material";

import { NAV } from "@app/configs";

// ----------------------------------------------------------------------

export default function Main({ children, sx, ...other }) {
  return (
    <Box
      component="main"
      sx={{
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        // height: `calc(100% - ${NAV.H_TOP_BAR}px)`,
        // maxHeight: `calc(100% - ${NAV.H_TOP_BAR}px)`,
        // overflow: "auto",
        // overflowX: "hidden",
        backgroundColor: "rgb(252, 252, 253)",
        ...sx,
      }}
      {...other}
    >
      {children}
    </Box>
  );
}
