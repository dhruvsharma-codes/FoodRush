// import { createSlice } from "@reduxjs/toolkit";

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: {
//     items: JSON.parse(localStorage.getItem("cart")) || [],
//     restaurantId: localStorage.getItem("cartRestaurant") || null,
//   },
//   reducers: {
//     addToCart: (state, action) => {
//       const { item, restaurantId } = action.payload;
//       // Clear cart if different restaurant
//       if (state.restaurantId && state.restaurantId !== restaurantId) {
//         state.items = [];
//       }
//       state.restaurantId = restaurantId;
//       const existing = state.items.find((i) => i._id === item._id);
//       if (existing) {
//         existing.quantity += 1;
//       } else {
//         state.items.push({ ...item, quantity: 1 });
//       }
//       localStorage.setItem("cart", JSON.stringify(state.items));
//       localStorage.setItem("cartRestaurant", restaurantId);
//     },
//     removeFromCart: (state, action) => {
//       const existing = state.items.find((i) => i._id === action.payload);
//       if (existing?.quantity > 1) {
//         existing.quantity -= 1;
//       } else {
//         state.items = state.items.filter((i) => i._id !== action.payload);
//       }
//       localStorage.setItem("cart", JSON.stringify(state.items));
//     },
//     clearCart: (state) => {
//       state.items = [];
//       state.restaurantId = null;
//       localStorage.removeItem("cart");
//       localStorage.removeItem("cartRestaurant");
//     },
//   },
// });

// export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
// export default cartSlice.reducer;












// store/slices/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items:        JSON.parse(localStorage.getItem("cart")) || [],
    restaurantId: localStorage.getItem("cartRestaurant") || null,
  },
  reducers: {
    addToCart: (state, action) => {
      const { item, restaurantId } = action.payload;
      // Clear if different restaurant
      if (state.restaurantId && state.restaurantId !== restaurantId) {
        state.items = [];
      }
      state.restaurantId = restaurantId;
      const existing = state.items.find((i) => i._id === item._id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
      localStorage.setItem("cartRestaurant", restaurantId);
    },

    removeFromCart: (state, action) => {
      const existing = state.items.find((i) => i._id === action.payload);
      if (existing?.quantity > 1) {
        existing.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i._id !== action.payload);
      }
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items        = [];
      state.restaurantId = null;
      localStorage.removeItem("cart");
      localStorage.removeItem("cartRestaurant");
    },

    // ✅ Clear cart on logout — call this from authSlice extraReducers
    // or call clearCart() when dispatching logout
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;