import { AuthToken } from "@app/global";
import axios from "axios";

/**
 * this token is used for genrate otp,
 * validate otp and create account api
 */
let defaultToken = "1ed8ca88ecb3b4307b29fe7b0220f8cf6f8761f9";

export const ApiRequest = axios.create({
  baseURL: "https://dailyneeds-dev.azurewebsites.net/",
  // timeout: 1000,
  headers: {
    Authorization: `Bearer ${defaultToken}`,
  },
});

export const SetAuthToken = (token) => {
  if (token && token !== null) {
    new AuthToken(token);
    ApiRequest.defaults.headers.Authorization = `Bearer ${token}`;
  }
};
