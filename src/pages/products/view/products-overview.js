import { Stack, Typography } from "@mui/material";

import { Iconify } from "@app/components";

const ProductsOverview = ({ data }) => {
  return (
    <Stack
      flexDirection="row"
      alignItems="center"
      sx={{
        minHeight: "80px",
        backgroundColor: "#fff",
        width: "100%",
        mr: "2px",
        borderRadius: "10px",
      }}
    >
      <Iconify icon={data?.icon} sx={{ color: data?.iconColor, ml: 3 }} />
      <Stack ml={2}>
        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 550,
            letterSpacing: "1px",
            lineHeight: 2.46,
            color: "rgb(102, 112, 133)",
            fontFamily: "monospace",
          }}
        >
          {data.type}
        </Typography>
        <Typography
          variant="h6"
          sx={{ fontFamily: "Inter, sans-serif", letterSpacing: "0.5px" }}
        >
          {data.value}
        </Typography>
      </Stack>
    </Stack>
  );
};

export default ProductsOverview;
