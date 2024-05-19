import { Stack } from "@mui/material";

import NavList from "./NavList";

// ----------------------------------------------------------------------

export default function NavSectionVertical({ data, item, ...other }) {
  return (
    <Stack>
      {data.map((item) => (
        <NavList
          key={item.title}
          data={item}
          depth={1}
          hasChild={!!item.children}
        />
      ))}
    </Stack>
  );
}
