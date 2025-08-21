import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null, // Stores user data if logged in
    token: null, // Stores authentication token
    isAuthenticated: false,
    isLoading: false,
    error: null,
  },
  reducers: {
    // You'll add your authentication-related actions (reducers) here
    // For example:
    // loginSuccess: (state, action) => {
    //   state.user = action.payload.user;
    //   state.token = action.payload.token;
    //   state.isAuthenticated = true;
    //   state.isLoading = false;
    //   state.error = null;
    // },
    // loginFail: (state, action) => {
    //   state.user = null;
    //   state.token = null;
    //   state.isAuthenticated = false;
    //   state.isLoading = false;
    //   state.error = action.payload;
    // },
    // logout: (state) => {
    //   state.user = null;
    //   state.token = null;
    //   state.isAuthenticated = false;
    //   state.isLoading = false;
    //   state.error = null;
    // },
    // You can also handle loading states or clear errors
  },
  // You might also have extraReducers for async thunks (e.g., for login API calls)
});

// Export actions and reducer
// export const { loginSuccess, loginFail, logout } = authSlice.actions; // Uncomment when you add actions
export default authSlice.reducer;