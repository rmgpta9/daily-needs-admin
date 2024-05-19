/* eslint-disable jsx-a11y/alt-text */
import { useEffect, useState } from "react";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { PATH_AUTH } from "@app/routes/paths";
import { useDispatch, useSelector } from "react-redux";
import { tryLogout } from "@app/redux/slices";
import { RequestStatus } from "@app/constants";

const ProfileSettingMenu = () => {
  const settings = ["Profile", "Account", "Log Out"];

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const authStatus = useSelector((state) => state.auth.logout.status);

  useEffect(() => {
    if (authStatus === RequestStatus.SUCCESS) {
      navigate(PATH_AUTH.addMobileNumber);
    }
  }, [authStatus, navigate]);

  const handleLogout = () => {
    dispatch(tryLogout());
    handleCloseUserMenu();
  };

  return (
    <Box sx={{ flexGrow: 0 }}>
      <Tooltip title="Open settings">
        <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
          <img
            style={{ height: "40px", borderRadius: "10px" }}
            src="https://carpatin-dashboard.devias.io/assets/avatars/avatar-chen-simmons.jpg"
          />
          <Stack ml={1}>
            <Typography
              textAlign={"left"}
              sx={{
                fontSize: "0.75rem;",
                fontWeight: 400,
                letterSpacing: "0px",
                fontFamily: "Inter, sans-serif",
                color: "rgb(152, 162, 179)",
              }}
              color="white"
            >
              Owner
            </Typography>
            <Typography
              textAlign={"left"}
              sx={{
                fontSize: "15px",
                fontWeight: 500,
                letterSpacing: "0px",
                fontFamily: "Inter, sans-serif",
                color: "white",
              }}
            >
              Developer Account
            </Typography>
          </Stack>
        </IconButton>
      </Tooltip>
      <Menu
        id="menu-appbar"
        anchorEl={anchorElUser}
        open={Boolean(anchorElUser)}
        onClose={handleCloseUserMenu}
      >
        {settings.map((setting) => (
          <MenuItem
            key={setting}
            onClick={setting === "Logout" ? handleLogout : handleCloseUserMenu}
            // to={setting === "Profile" && PATH_PROFILE.completedOrders}
            component={Link}
            sx={{ width: "200px" }}
          >
            <Typography textAlign="center">{setting}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

export default ProfileSettingMenu;
