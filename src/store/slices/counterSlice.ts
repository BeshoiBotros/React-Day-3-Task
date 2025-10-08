import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
}

const initialState: CounterState = { value: 0 };

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state, action: PayloadAction<number | undefined>) {
      const inc = action.payload ?? 1;
      state.value += inc;
    },
    reset(state) {
      state.value = 0;
    },
  },
});

export const { increment, reset } = counterSlice.actions;
export default counterSlice.reducer;
