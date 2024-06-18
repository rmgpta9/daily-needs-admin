import { createSlice } from "@reduxjs/toolkit";

import { RequestStatus } from "@app/constants";

const initialState = {
  signIn: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
  forgetPasswordOtp: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
  resetPassword: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
  userAccount: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
  logout: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
  changePassword: {
    status: RequestStatus.IDLE,
    data: [],
    error: {},
  },
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state) => {
      state.signIn.status = RequestStatus.RUNNING;
    },
    loginSuccess: (state) => {
      state.signIn.status = RequestStatus.SUCCESS;
    },
    loginFailed: (state, action) => {
      state.signIn.status = RequestStatus.ERROR;
      state.signIn.error = action.payload;
    },
    forgetPassword: (state) => {
      state.forgetPasswordOtp.status = RequestStatus.RUNNING;
    },
    forgetPasswordSuccess: (state) => {
      state.forgetPasswordOtp.status = RequestStatus.SUCCESS;
    },
    forgetPasswordFailed: (state, action) => {
      state.forgetPasswordOtp.status = RequestStatus.ERROR;
    },
    resetPassword: (state) => {
      state.resetPassword.status = RequestStatus.RUNNING;
    },
    resetPasswordSuccess: (state) => {
      state.resetPassword.status = RequestStatus.SUCCESS;
    },
    resetPasswordFailed: (state, action) => {
      state.resetPassword.status = RequestStatus.ERROR;
    },
    tryLogout: (state) => {
      state.logout.status = RequestStatus.RUNNING;
    },
    logoutSuccess: (state) => {
      state.logout.status = RequestStatus.SUCCESS;
    },
    logoutFailed: (state, action) => {
      state.logout.status = RequestStatus.ERROR;
      state.logout.error = action.payload;
    },
    changePassword: (state) => {
      state.changePassword.status = RequestStatus.RUNNING;
    },
    changePasswordSuccess: (state) => {
      state.changePassword.status = RequestStatus.SUCCESS;
    },
    changePasswordFailed: (state, action) => {
      state.changePassword.status = RequestStatus.ERROR;
    },
  },
});

export const {
  login,
  loginSuccess,
  loginFailed,
  forgetPassword,
  forgetPasswordSuccess,
  forgetPasswordFailed,
  resetPassword,
  resetPasswordSuccess,
  resetPasswordFailed,
  tryLogout,
  logoutSuccess,
  logoutFailed,
  changePassword,
  changePasswordSuccess,
  changePasswordFailed,
} = authSlice.actions;

export default authSlice.reducer;
