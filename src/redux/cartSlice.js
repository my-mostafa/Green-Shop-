import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    addItem: (state, action) => {
      // مثل نسخه‌ی اولیه: اگه وجود نداشت اضافه کن، ولی quantity رو هم ۱ بذار
      if (!state.items.some(item => item.id === action.payload.id)) {
        state.items.push({
          ...action.payload,
          quantity: 1,   // مقدار اولیه
        });
      }
    },
    removeItem: (state, action) => {
      // دقیقاً مثل قبل: action.payload یک object شامل id است
      state.items = state.items.filter(item => item.id !== action.payload.id);
    },
    incrementQuantity: (state, action) => {
      // action.payload مستقیماً id محصول است (عدد)
      const item = state.items.find(item => item.id === action.payload);
      if (item) item.quantity += 1;
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find(item => item.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    toggleCart: (state, action) => {
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        state.items = state.items.filter(item => item.id !== action.payload.id);
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
  },
});

export const {
  addItem,
  removeItem,
  incrementQuantity,
  decrementQuantity,
  toggleCart,
} = cartSlice.actions;

export default cartSlice.reducer;