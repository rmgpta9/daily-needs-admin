import { combineReducers } from '@reduxjs/toolkit'

import authReducer from './slices/authSlice'
import dashboardReducer from './slices/dashboardSlice'
import commonSlice, { resetAllReduxState } from './slices/commonSlice'

const appReducer = combineReducers({
  dashboard: dashboardReducer,
  auth: authReducer,
  common: commonSlice,
})

// Reset all redux data
const rootReducer = (state, action) => {
  if (action.type === resetAllReduxState.type) {
    return appReducer(undefined, action)
  }
  return appReducer(state, action)
}

export default rootReducer
