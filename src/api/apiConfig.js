import axios from 'axios'

/**
 * this token is used for genrate otp,
 * validate otp and create account api
 */
const defaultToken = '1ed8ca88ecb3b4307b29fe7b0220f8cf6f8761f9'

export const ApiRequest = axios.create({
  baseURL: 'http://172.20.10.3:81/',
  // timeout: 1000,
  headers: {
    Authorization: `Token ${defaultToken}`
  }
})

export const SetAuthToken = token => {
  if (token && token !== null) {
    ApiRequest.defaults.headers.Authorization = `Token ${token}`
  }
}
