import { styled } from "@mui/material";

export const StyledContent = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  width: "45%",
  margin: "0 5vw 0 5vw",

  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));
