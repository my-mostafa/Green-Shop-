// features/filters/filtersSlice.js
import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    activeFilters: [],  // هر عضو: { id: 'filterId', value: 'selectedOption' }
  },
  reducers: {
    addFilter: (state, action) => {
      const { id, value } = action.payload;
      const existing = state.activeFilters.find(f => f.id === id);
      if (existing) {
        existing.value = value;   // بروزرسانی مقدار
      } else {
        state.activeFilters.push({ id, value });
      }
    },
    // اگر لازم است فیلتری حذف شود، می‌توانید اکشن دیگری اضافه کنید
    // removeFilter: (state, action) => { ... }
  },
});

export const { addFilter } = filtersSlice.actions;
export default filtersSlice.reducer;