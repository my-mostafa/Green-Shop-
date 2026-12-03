import { configureStore } from '@reduxjs/toolkit';
import wishlistReducer from "./wishlistSlice";
import cartReducer from "./cartSlice";
import filtersReducer from "./filtersSlice";


export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    cart: cartReducer,
    filters: filtersReducer 

},
});
