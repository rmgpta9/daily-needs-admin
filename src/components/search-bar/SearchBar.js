import { useMemo } from "react";
import {
  Badge,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  debounce,
} from "@mui/material";

import { Iconify } from "../iconify";

const SearchBar = ({
  sx,
  filterShown = false,
  onClickFilter,
  activeDebounce = true,
  onChange,
  isFilterApplied = false,
  style,
  startAdornment,
  endAdornment,
  ...rest
}) => {
  const searchDelayed = useMemo(
    () => (activeDebounce && onChange ? debounce(onChange, 300) : onChange),
    [onChange, activeDebounce]
  );

  return (
    <Stack direction="row" sx={sx} spacing={1}>
      <TextField
        fullWidth
        placeholder="Search..."
        onChange={searchDelayed}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
            height: "80%",
            "& fieldset": {
              borderColor: "rgb(242, 244, 247)", // Default border color
            },
            "&:hover fieldset": {
              borderColor: "rgb(242, 244, 247)", // Border color on hover
              borderWidth: "1px",
            },
            "&.Mui-focused fieldset": {
              borderColor: "rgb(242, 244, 247) !important", // Border color when focused
              borderWidth: "1px",
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgb(242, 244, 247) !important",
                borderWidth: "1px",
              },
            },
          },
        }}
        {...rest}
        InputProps={{
          style: {
            ...style,
            borderRadius: "10px",
            backgroundColor: "#FFFFFF",
            height: " 80%",
          },
          startAdornment: (
            <InputAdornment position="start"><Iconify icon='ion:search-outline'/></InputAdornment>
          ),
        }}
      />

      {filterShown && (
        <IconButton onClick={onClickFilter} sx={{ p: 2 }}>
          <Badge variant="dot" color="primary" invisible={!isFilterApplied}>
            <Iconify
              icon="material-symbols:filter-list-rounded"
              color="text.primary"
            />
          </Badge>
        </IconButton>
      )}
    </Stack>
  );
};

export default SearchBar;
