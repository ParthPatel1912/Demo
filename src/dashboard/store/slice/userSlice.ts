import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// Define a type for the slice state
interface UserState {
  name: string;
  email: string;
  isAuthenticated: boolean;
}

// Define the initial state using that type (Sample Data)
const initialState: UserState = {
  name: "",
  email: "",
  isAuthenticated: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserState>) => {
      state.name = action.payload.name;
      state.email = action.payload.email;
      state.isAuthenticated = action.payload.isAuthenticated;
    },
    clearUser: (state) => {
      state.name = '';
      state.email = '';
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;
