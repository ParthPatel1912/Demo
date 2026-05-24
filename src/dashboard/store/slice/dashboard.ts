import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';

export interface Users {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
    gender: string;
    phone: string;
}

export interface DashboardState {
    users: Users[];
    isLoading: boolean;
    error: string | null;
}

const initialState: DashboardState = {
    users: [],
    isLoading: false,
    error: null,
};

export const fetchDashboardData = createAsyncThunk(
    'dashboard/fetchData',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch(`https://dummyjson.com/users`);
            if (!response.ok) throw new Error('Failed to fetch data');
            
            const data = await response.json();
            return data.users as Users[];
        } catch (error: any) {
            return rejectWithValue(error.message || 'Something went wrong');
        }
    }
);

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDashboardData: (state, action: PayloadAction<Users[]>) => {
      state.users = action.payload;
    },
  },
  // 2. Handle the different API states (pending, fulfilled, rejected)
  extraReducers: (builder) => {
    builder
        .addCase(fetchDashboardData.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(fetchDashboardData.fulfilled, (state, action) => {
            state.isLoading = false;
            // Update state with API response array
            state.users = action.payload;
        })
        .addCase(fetchDashboardData.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
  }
});

export const { setDashboardData } = dashboardSlice.actions;

export default dashboardSlice.reducer;