import { Box, Divider, Stack, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts";

const BillsOrders = ({ chartData: data }) => {
  return (
    <Stack
      sx={{
        width: "100%",
        // height: " 140px",
        borderRadius: "10px",
        boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        backgroundColor: "#fff",
        marginTop: 5,
      }}
    >
      <Stack padding={2}>
        <Typography variant="subtitle1">Bills And Orders</Typography>
      </Stack>
      <Divider width="100%" />
      <Box sx={{ width: "100%", height: "400px" }}>
        <BarChart
          xAxis={[
            {
              scaleType: "band",
              data: data.map((item) => item.name),
            },
          ]}
          series={[
            {
              data: data.map((item) => item.series1),
              color: "rgba(18, 183, 106, 0.85)",
            },
            {
              data: data.map((item) => item.series2),
              color: "rgba(2, 122, 72, 0.85)",
            },
          ]}
        />
      </Box>
    </Stack>
  );
};

export default BillsOrders;
