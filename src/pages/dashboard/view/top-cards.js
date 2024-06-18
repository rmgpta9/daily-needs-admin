import { Button, Divider, Stack, Typography } from "@mui/material";

import { Iconify } from "@app/components";
import useResponsive from "@app/components/hooks/use-responsive";

const TopCards = ({ card }) => {
  const { cardName, numbers, icon, buttonName } = card;
  const isResponsive = useResponsive("down", "lg");

  return (
    <Stack
      style={{
        width: isResponsive ? "100%" : "32%",
        height: " 140px",
        borderRadius: "10px",
        boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        backgroundColor: "#fff",
        marginTop: 10,
      }}
    >
      <Stack
        flexDirection={"row"}
        sx={{ height: "70%", padding: "16px", alignItems: "center" }}
      >
        <Stack
          style={{
            width: "40px",
            height: "40px",
            backgroundColor: "rgba(18, 183, 106, 0.12)",
            borderRadius: "50%",
            alignItems: "center",
            justifyContent: "center",
            marginRight: "10px",
          }}
        >
          <Iconify icon={icon} sx={{ color: "rgb(18, 183, 106)" }} />
        </Stack>
        <Stack>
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
            {cardName}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontFamily: "Inter, sans-serif", letterSpacing: "0.5px" }}
          >
            {numbers}
          </Typography>
        </Stack>
      </Stack>
      <Divider style={{ width: "100%" }} />
      <Button
        sx={{
          margin: "8px",
          width: "110px",
          color: "#292929",
          fontSize: "13px",
          paddingLeft: "5px",
          alignSelf: "flex-start",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {buttonName}
        <Iconify icon="solar:arrow-right-linear" />
      </Button>
    </Stack>
  );
};

export default TopCards;
