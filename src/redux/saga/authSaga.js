import { put, all, takeLatest, call, select } from "redux-saga/effects";

import {
  forgetPassword,
  forgetPasswordFailed,
  forgetPasswordSuccess,
  login,
  loginFailed,
  loginSuccess,
  resetPassword,
  resetPasswordFailed,
  setAuthToken,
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
    console.log("response", response);
    yield put(loginSuccess());
    yield SetAuthToken(response?.data?.access_token);
    yield put(setAuthToken(response?.data?.access_token));
    // yield put(setUserInfo(userInfo))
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
      `${ApiEndPoints.ForgetPassword}?email=${email}`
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

export default function* authSaga() {
  yield all([takeLatest(login, loginSaga)]);
  yield all([takeLatest(forgetPassword, forgetPasswordSaga)]);
  yield all([takeLatest(resetPassword, resetPasswordSaga)]);
}
