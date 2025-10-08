import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export interface User {
  id: number;
  name: string;
  email: string;
}

interface UsersState {
  items: User[];
  loading: boolean;
  error?: string | null;
}

const initialState: UsersState = { items: [], loading: false, error: null };

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (id?: string) => {
    const base = "https://jsonplaceholder.typicode.com/users";
    const url = id ? `${base}/${id}` : base;
    const res = await fetch(url);
    if (!res.ok) {
      const err: any = new Error("Fetch failed");
      err.status = res.status;
      throw err;
    }
    const data = await res.json();
    return data;
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        if (Array.isArray(action.payload)) {
          state.items = action.payload;
        } else if (action.payload && action.payload.id) {
          state.items = [action.payload];
        }
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        // @ts-ignore
        if (action.error && (action.error as any).message) {
          state.error = action.error.message;
        } else {
          state.error = "Failed to fetch users";
        }
      });
  },
});

export default usersSlice.reducer;
