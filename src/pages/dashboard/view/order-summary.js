import { Box, Divider, Stack, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts";

import useResponsive from "@app/components/hooks/use-responsive";

const OrderSummary = () => {
  const isResponsive = useResponsive("down", "lg");

  const data1 = [
    { label: "Complete", value: 600, color: "rgb(18, 183, 106)" },
    { label: "Pending", value: 400, color: "rgb(247, 144, 9)" },
    { label: "Canceled", value: 200, color: "rgb(240, 68, 56)" },
    { label: "Refunded", value: 100, color: "rgb(234, 236, 240)" },
  ];
  const series = [
    {
      innerRadius: 60,
      outerRadius: 90,
      id: "series-1",
      data: data1,
    },
  ];
  const pieParams = { margin: { right: 5 } };

  return (
    <Stack
      sx={{
        width: isResponsive ? "100%" : "49%",
        // height: " 140px",
        borderRadius: "10px",
        boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        backgroundColor: "#fff",
        marginTop: 5,
      }}
    >
      <Stack padding={2}>
        <Typography variant="subtitle1">Orders Summary</Typography>
      </Stack>
      <Divider width="100%" />
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 0, md: 4 }}
        sx={{ width: "100%" }}
      >
        <Box
          sx={{
            flexGrow: 1,
            width: "100%",
            height: "300px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PieChart
            series={series}
            //   width={400}
            //   height={300}
            slotProps={{
              legend: { hidden: true },
            }}
            {...pieParams}
          />
        </Box>
      </Stack>
      <Stack justifyContent="space-between" flexDirection="row" padding={2}>
        <Typography variant="h6">Total</Typography>
        <Typography variant="h6">100</Typography>
      </Stack>
      {data1.map((data, index) => {
        return (
          <Stack
            key={index}
            justifyContent="space-between"
            flexDirection="row"
            padding={2}
          >
            <Typography
              color="rgb(102, 112, 133)"
              display="flex"
              flexDirection="row"
              alignItems="center"
            >
              <Stack
                sx={{
                  backgroundColor: data.color,
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  mr: 1,
                }}
              />
              {data.label}
            </Typography>
            <Typography color="rgb(102, 112, 133)">{data.value}</Typography>
          </Stack>
        );
      })}
    </Stack>
  );
};

export default OrderSummary;
