import { createSlice } from '@reduxjs/toolkit'

import { RequestStatus } from '@app/constants'

const initialState = {
  orders: {
    status: RequestStatus.IDLE,
    data: [],
    error: {}
  },
  selectedContacts: [],
  orderStatus: {
    status: RequestStatus.IDLE,
    data: [],
    error: {}
  },
  receivedOrderFilterApplied: false,
  purchasedOrderFilterApplied: false,
  receivedOrderFilter: {
    orderstatus: [],
    personnumber: [],
    date: [],
    zipcode: []
  },
  purchaseOrderFilter: {
    orderstatus: [],
    personnumber: [],
    date: [],
    zipcode: []
  }
}

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    getOrders: state => {
      state.orders.status = RequestStatus.RUNNING
    },
    ordersSuccess: (state, action) => {
      state.orders.data = action.payload
      state.orders.status = RequestStatus.SUCCESS
    },
    ordersFailed: (state, action) => {
      state.orders.status = RequestStatus.ERROR
      state.orders.error = action.payload
    },
    setSelectedContacts: (state, action) => {
      state.selectedContacts = action.payload
    },
    filterReceviedOrders: state => {
      state.orders.status = RequestStatus.RUNNING
    },
    filterPurchasedOrders: state => {
      state.orders.status = RequestStatus.RUNNING
    },
    updateReceivedOrderFilterStatus: (state, action) => {
      state.receivedOrderFilterApplied = action.payload
    },
    updatePurchasedOrderFilterStatus: (state, action) => {
      state.purchasedOrderFilterApplied = action.payload
    },
    updateOrderStatus: state => {
      state.orderStatus.status = RequestStatus.RUNNING
    },
    updateOrderStatusSuccess: (state, action) => {
      state.orderStatus.data = action.payload
      state.orderStatus.status = RequestStatus.SUCCESS
    },
    updateOrderStatusFailed: (state, action) => {
      state.orderStatus.status = RequestStatus.ERROR
      state.orderStatus.error = action.payload
    },
    setReceivedOrderFilter: (state, action) => {
      state.receivedOrderFilter = {
        ...state.receivedOrderFilter,
        ...action.payload
      }
    },
    setPurchasedOrderFilter: (state, action) => {
      state.purchaseOrderFilter = {
        ...state.purchaseOrderFilter,
        ...action.payload
      }
    }
  }
})

export const {
  getOrders,
  ordersSuccess,
  ordersFailed,
  setSelectedContacts,
  filterReceviedOrders,
  filterPurchasedOrders,
  setReceivedOrderFilter,
  setPurchasedOrderFilter,
  updateReceivedOrderFilterStatus,
  updatePurchasedOrderFilterStatus,
  updateOrderStatus,
  updateOrderStatusSuccess,
  updateOrderStatusFailed
} = dashboardSlice.actions
export default dashboardSlice.reducer
