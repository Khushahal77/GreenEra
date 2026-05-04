import { createSlice } from '@reduxjs/toolkit';

let initialUserInfo = null;
try {
  const userInfoStr = localStorage.getItem('userInfo');
  if (userInfoStr && userInfoStr !== 'undefined') {
    initialUserInfo = JSON.parse(userInfoStr);
  }
} catch (error) {
  console.error("Error parsing userInfo from localStorage:", error);
}

const initialState = {
  userInfo: initialUserInfo,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.userInfo = action.payload;
      localStorage.setItem('userInfo', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.userInfo = null;
      localStorage.removeItem('userInfo');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
