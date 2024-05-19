import * as React from "react";
import { Stack } from "@mui/material";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import { Contacts } from "@app/pages/buy-products";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%", height: "89vh" }}>
      <Box>
        <Stack ml={9}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="basic tabs example"
          >
            {/* <Tab label="Products" {...a11yProps(0)} /> */}
            <Tab label="Contacts" {...a11yProps(0)} />
            <Tab label="Self" {...a11yProps(1)} />
          </Tabs>
        </Stack>
      </Box>
      {/* <CustomTabPanel value={value} index={0}>
        <Products />
      </CustomTabPanel> */}
      <CustomTabPanel value={value} index={0}>
        <Contacts />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Item Three
      </CustomTabPanel>
    </Box>
  );
}
