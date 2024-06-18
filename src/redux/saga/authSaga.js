import { put, all, takeLatest, call, select } from "redux-saga/effects";

import {
  changePassword,
  changePasswordFailed,
  changePasswordSuccess,
  forgetPassword,
  forgetPasswordFailed,
  forgetPasswordSuccess,
  login,
  loginFailed,
  loginSuccess,
  logoutFailed,
  logoutSuccess,
  resetAllReduxState,
  resetPassword,
  resetPasswordFailed,
  setAuthToken,
  setUserInfo,
  tryLogout,
} from "../slices";
import { ApiEndPoints, ApiRequest, SetAuthToken } from "@app/api";

function* loginSaga({ payload }) {
  const { email, password } = payload;
  console.log("payload", payload);
  try {
    const response = yield call(ApiRequest.post, ApiEndPoints.LOGIN_API, {
      grantType: "password",
      email: email,
      username: "string",
      password: password,
      appType: "Web",
    });
    yield put(loginSuccess());
    yield SetAuthToken(response?.data?.access_token);
    yield put(setAuthToken(response?.data?.access_token));
    yield put(setUserInfo(response.data));
  } catch (err) {
    console.log("error in login", err);
    yield put(loginFailed({ message: err?.message }));
  }
}

function* forgetPasswordSaga({ payload }) {
  console.log("forgetPasswordSaga called", payload);
  const { email } = payload;
  try {
    const response = yield call(
      ApiRequest.get,
      `${ApiEndPoints.FORGET_PASSWORD}?email=${email}`
    );
    console.log(response);
    yield put(forgetPasswordSuccess());
  } catch (error) {
    yield put(forgetPasswordFailed(error.message));
  }
}

function* resetPasswordSaga({ payload }) {
  console.log("resetPasswordSaga called", payload);
  // const { email } = payload;
  try {
    const response = yield call(ApiRequest.post, ApiEndPoints.LOGIN_API, {});
  } catch (error) {
    yield put(resetPasswordFailed(error.message));
  }
}

function* tryLogoutSaga() {
  try {
    yield call(ApiRequest.post, ApiEndPoints.SIGN_OUT, {
      applicationType: "Web",
    });
    yield put(resetAllReduxState());
    yield put(logoutSuccess());
  } catch (error) {
    console.log("errror", error);
    yield put(logoutFailed());
  }
}

function* changePasswordSaga({ payload }) {
  const { userId } = yield select((state) => state.common.userInfo);
  console.log("changePasswordSaga called", { ...payload, user: userId });
  try {
    const resp = yield call(ApiRequest.post, ApiEndPoints.CHANGE_PASSWORD, {
      ...payload,
      user: userId,
    });
    console.log("resp", resp);
    yield put(changePasswordSuccess());
  } catch (error) {
    console.log(error);
    yield put(changePasswordFailed());
  }
}
export default function* authSaga() {
  yield all([takeLatest(login, loginSaga)]);
  yield all([takeLatest(forgetPassword, forgetPasswordSaga)]);
  yield all([takeLatest(resetPassword, resetPasswordSaga)]);
  yield all([takeLatest(tryLogout, tryLogoutSaga)]);
  yield all([takeLatest(changePassword, changePasswordSaga)]);
}
