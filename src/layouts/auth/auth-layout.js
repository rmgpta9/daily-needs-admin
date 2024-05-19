import { Stack, Hidden, Box } from "@mui/material";

import { SideIllustration, Logo } from "@app/components";
import { StyledContent } from "./styles";

// --------------------------------------------------------------

const hideIllustrationBreakpoints = ["xs"];
const showLogoBreakpoints = ["lg", "md", "xl", "sm"];

// eslint-disable-next-line react/prop-types
const AuthLayout = ({ children }) => {
  return (
    <>
      <Stack direction="row" flex={1}>
        <Hidden only={hideIllustrationBreakpoints}>
          <Box width="60%" height={1}>
            <SideIllustration />
          </Box>
        </Hidden>

        <StyledContent>
          <Hidden only={showLogoBreakpoints}>
            <Stack alignItems="center" mb={5}>
              <Logo />
            </Stack>
          </Hidden>

          {children}
        </StyledContent>
      </Stack>
    </>
  );
};
export { AuthLayout };
