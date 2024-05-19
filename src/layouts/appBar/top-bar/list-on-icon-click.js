import { Menu, MenuItem, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const ListOnIconClick = (props) => {
  const pages = props.pages;

  return (
    <Menu
      id="menu-appbar"
      anchorEl={props.anchorElNav}
      open={Boolean(props.anchorElNav)}
      onClose={props.handleCloseNavMenu}
      sx={{
        display: { xs: "block", md: "none" },
      }}
    >
      {pages.map((page, index) => (
        <MenuItem
          key={index}
          onClick={props.handleCloseNavMenu}
          to={page.path}
          component={Link}
        >
          <Typography textAlign="center">{page.title}</Typography>
        </MenuItem>
      ))}
    </Menu>
  );
};

export default ListOnIconClick;
