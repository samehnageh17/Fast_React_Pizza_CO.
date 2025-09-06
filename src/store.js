import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./features/user/userSlice";

import createSlice from "./features/cart/cartSlice";
const store = configureStore({
  reducer: {
    user: userReducer,
    cart: createSlice,
  },
});
export default store;
