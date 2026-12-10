import { createSlice } from '@reduxjs/toolkit';

const getStoredWishlist = () => {
  try {
    const saved = localStorage.getItem('fashionbridge_wishlist');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

const initialState = {
  items: getStoredWishlist()
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const index = state.items.findIndex(item => item.id === product.id);

      if (index > -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          originalPrice: product.originalPrice || product.price,
          category: product.category,
          images: product.images || [],
          rating: product.rating,
          inStock: product.inStock,
          sizes: product.sizes || [],
          colors: product.colors || []
        });
      }

      localStorage.setItem('fashionbridge_wishlist', JSON.stringify(state.items));
    },

    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter(item => item.id !== productId);
      localStorage.setItem('fashionbridge_wishlist', JSON.stringify(state.items));
    },

    clearWishlist: (state) => {
      state.items = [];
      localStorage.removeItem('fashionbridge_wishlist');
    }
  }
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
