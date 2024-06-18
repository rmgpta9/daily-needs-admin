import * as React from "react";
import { Stack } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs({ tabValue, tabs }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    tabValue(newValue);
  };

  return (
    <Box
      sx={{
        width: "100%",
        borderBottom: 1,
        borderColor: "rgb(242, 244, 247)",
        pl: 3,
        pr: 3,
      }}
    >
      <Stack>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          {tabs.map((label, index) => (
            <Tab
              key={index}
              label={label}
              sx={{
                fontWeight: "regular",
                fontSize: "14px",
                letterSpacing: "1px",
              }}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Stack>
    </Box>
  );
}
