import { Button, Divider, Stack, Typography } from "@mui/material";

import useResponsive from "@app/components/hooks/use-responsive";

const LatestCustomers = () => {
  const isResponsive = useResponsive("down", "lg");
  return (
    <Stack
      sx={{
        width: isResponsive ? "100%" : "49%",
        height: " 140px",
        borderRadius: "10px",
        boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        backgroundColor: "#fff",
        marginTop: 5,
      }}
    >
      <Stack padding={2}>
        <Typography variant="subtitle1">Latest Customers</Typography>
      </Stack>
      <Divider width="100%" />
      <Stack
        flexDirection="row"
        justifyContent={"space-between"}
        alignItems="center"
        padding={2}
      >
        <Typography
          styles={{
            fontSize: "15px",
          }}
        >
          24 May
        </Typography>
        <Typography color="rgb(102, 112, 133)">Raman Gupta</Typography>
        <Stack>
          <Typography color="rgb(102, 112, 133)" variant="body2">
            <span
              style={{
                fontSize: "15px",
                color: "black",
              }}
            >
              2
            </span>{" "}
            orders placed
          </Typography>
          <Typography color="rgb(102, 112, 133)" variant="body2">
            <span
              style={{
                fontSize: "15px",
                color: "black",
              }}
            >
              $684.45
            </span>{" "}
            spent
          </Typography>
        </Stack>
        <Button
          variant="contained"
          sx={{
            p: 0.5,
            fontSize: "14px",
            fontWeight: 400,
            letterSpacing: "0.5px",
          }}
        >
          Onboarded
        </Button>
      </Stack>
    </Stack>
  );
};

export default LatestCustomers;
