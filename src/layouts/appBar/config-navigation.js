import { PATH_DASH } from "@app/routes/paths";
import { Strings } from "@app/constants";
import { SvgColor } from "@app/components/svg-color";
// ----------------------------------------------------------------------

const icon = (name) => (
  <SvgColor
    src={`/assets/icons/navbar/${name}.svg`}
    sx={{ width: 40, height: 24 }}
  />
);

const ICONS = {
  dashboard: icon("ic_dashboard"),
  chat: icon("ic_chat"),
  myItems: icon("ic_myItems"),
};

const navConfig = [
  {
    // title: Strings.topBar.dashboard,
    // path: PATH_DASH.orderReceived,
    // icon: ICONS.dashboard,
  },
];

export default navConfig;
