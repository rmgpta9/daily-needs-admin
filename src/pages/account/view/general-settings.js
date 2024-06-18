import { Stack, Typography } from "@mui/material";

import { Strings } from "@app/constants";
import useResponsive from "@app/components/hooks/use-responsive";

import SettingsForm from "./settings-form";
import ChangePasswordForm from "./change-password-form";

const GeneralSettings = () => {
  const isResponsive = useResponsive("down", "md");
  return (
    <Stack m={3}>
      <Typography variant="h4" letterSpacing={1}>
        {Strings.page_title.generalSettings}
      </Typography>

      <Stack
        sx={{
          mt: 3,
          backgroundColor: "#fff",
          borderRadius: "10px",
          flexDirection: isResponsive ? "column" : "row",
          p: 3,
          boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        }}
      >
        <Typography variant="h6" width={"50%"} height={"60px"}>
          Settings
        </Typography>
        <SettingsForm />
      </Stack>

      <Stack
        sx={{
          mt: 3,
          backgroundColor: "#fff",
          borderRadius: "10px",
          flexDirection: isResponsive ? "column" : "row",
          p: 3,
          boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        }}
      >
        <Typography variant="h6" width={"50%"} height={"60px"}>
          Change Password
        </Typography>
        <ChangePasswordForm />
      </Stack>
    </Stack>
  );
};

export { GeneralSettings };
