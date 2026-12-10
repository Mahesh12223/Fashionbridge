import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  toasts: [],
  quickViewProduct: null,
  isSizeGuideOpen: false,
  sizeGuideCategory: 'men',
  isMobileMenuOpen: false,
  isSearchModalOpen: false
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    addToast: (state, action) => {
      const { message, type = 'info', duration = 3500 } = action.payload;
      const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
      state.toasts.push({ id, message, type, duration });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter(t => t.id !== action.payload);
    },
    openQuickView: (state, action) => {
      state.quickViewProduct = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewProduct = null;
    },
    openSizeGuide: (state, action) => {
      state.isSizeGuideOpen = true;
      state.sizeGuideCategory = action.payload || 'men';
    },
    closeSizeGuide: (state) => {
      state.isSizeGuideOpen = false;
    },
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    toggleSearchModal: (state) => {
      state.isSearchModalOpen = !state.isSearchModalOpen;
    },
    closeSearchModal: (state) => {
      state.isSearchModalOpen = false;
    }
  }
});

export const {
  addToast,
  removeToast,
  openQuickView,
  closeQuickView,
  openSizeGuide,
  closeSizeGuide,
  toggleMobileMenu,
  closeMobileMenu,
  toggleSearchModal,
  closeSearchModal
} = uiSlice.actions;

export default uiSlice.reducer;
