// import { createSlice } from "@reduxjs/toolkit";

// const authSlice = createSlice({
//   name: "auth",
//   initialState: {
//     user: JSON.parse(localStorage.getItem("user")) || null,
//     token: localStorage.getItem("accessToken") || null,
//     loading: false,
//   },
//   reducers: {
//     setCredentials: (state, action) => {
//       state.user = action.payload.user;
//       state.token = action.payload.accessToken;
//       localStorage.setItem("user", JSON.stringify(action.payload.user));
//       localStorage.setItem("accessToken", action.payload.accessToken);
//     },
//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       localStorage.removeItem("user");
//       localStorage.removeItem("accessToken");
//     },
//     setLoading: (state, action) => { state.loading = action.payload; },
//   },
// });

// export const { setCredentials, logout, setLoading } = authSlice.actions;
// export default authSlice.reducer;











// store/slices/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user:    JSON.parse(localStorage.getItem("user"))        || null,
    token:   localStorage.getItem("accessToken")             || null,
    loading: false,
  },
  reducers: {
    setCredentials: (state, action) => {
      state.user  = action.payload.user;
      state.token = action.payload.accessToken;
      localStorage.setItem("user",        JSON.stringify(action.payload.user));
      localStorage.setItem("accessToken", action.payload.accessToken);
    },

    logout: (state) => {
      state.user  = null;
      state.token = null;
      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      // ✅ Also clear cart on logout
      localStorage.removeItem("cart");
      localStorage.removeItem("cartRestaurant");
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setCredentials, logout, setLoading } = authSlice.actions;
export default authSlice.reducer;