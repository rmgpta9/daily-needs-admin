import { useEffect, useState } from "react";
import { Stack } from "@mui/material";
import { useLocation, useNavigate } from "react-router";

import BasicTabs from "@app/layouts/appBar/tab-view";
import { PATH_DASH } from "@app/routes/paths";
import { Team } from "./team";
import { OrganizationGeneralSettings } from "./organization-general-settings";

const OrganizationTabs = () => {
  const tabs = ["General", "Team"];
  const location = useLocation();
  const navigate = useNavigate();

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value === 0) {
      console.log("location called");
      navigate(PATH_DASH.organizationSettings);
    } else {
      navigate(PATH_DASH.team);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <Stack>
      <Stack
        sx={{
          m: 4,
          // boxShadow: "rgba(0, 0, 0, 0.06) 1px 2px 4px 2px",
        }}
      >
        <BasicTabs
          tabValue={(value) => setValue(value)}
          tabs={tabs}
          defaultTab={location.pathname.includes("team") ? 1 : 0}
        />

        {value === 0 && <OrganizationGeneralSettings />}
        {value === 1 && <Team />}
        {value === 2 && <Stack>Bill</Stack>}
      </Stack>
    </Stack>
  );
};

export { OrganizationTabs };
