import { createSlice } from "@reduxjs/toolkit";

// --------------------------------------------

export const initialState = {
  token: "",
};

const slice = createSlice({
  name: "common",
  initialState,
  reducers: {
    setToken(state, action) {
      state.token = action.payload;
    },
  },
});

export default slice.reducer;

export const { setToken } = slice.actions;
