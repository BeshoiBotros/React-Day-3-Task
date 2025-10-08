import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
// Make sure the file exists at the specified path, or update the path if needed
import counterReducer from "../store/slices/counterSlice";
import timerReducer from "../store/slices/timerSlice";
import notesReducer from "../store/slices/notesSlice";
import usersReducer from "../store/slices/usersSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    counter: counterReducer,
    timer: timerReducer,
    notes: notesReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
