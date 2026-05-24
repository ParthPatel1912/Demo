import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slice/userSlice';
import dashboardReducer from './slice/dashboard';

export const store = configureStore({
  reducer: {
    user: userReducer,
    dashboard: dashboardReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;