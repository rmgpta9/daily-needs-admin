import { all } from 'redux-saga/effects'

import authSaga from './authSaga'
import dashboardSaga from './dashboardSaga'


// single entry point to start all Sagas at once
export default function * rootSaga () {
  yield all([authSaga(), dashboardSaga()])
}
