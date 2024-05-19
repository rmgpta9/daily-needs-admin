import { createSlice, createAction } from '@reduxjs/toolkit'

const initialState = {
  userInfo: {},
  authToken: null,
  appSection: '',
}

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    setAppSection: (state, action) => {
      state.appSection = action.payload
    },
    setUserInfo: (state, action) => {
      state.userInfo = { ...state.userInfo, ...action.payload }
    },
    setAuthToken: (state, action) => {
      state.authToken = action.payload
    }
  }
})

export const {
  setUserInfo,
  setAppSection,
  setAuthToken,
} = commonSlice.actions

export const resetAllReduxState = createAction('resetAllReduxState')

export default commonSlice.reducer
