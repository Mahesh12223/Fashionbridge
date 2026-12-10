import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (params = {}, { rejectWithValue }) => {
    try {
      const data = await api.getProducts(params);
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load products");
    }
  },
);

export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (productData, { rejectWithValue }) => {
    try {
      const created = await api.createProduct(productData);
      return created;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to add product");
    }
  },
);

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const updated = await api.updateProduct(id, data);
      return updated;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to update product");
    }
  },
);

export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id, { rejectWithValue }) => {
    try {
      await api.deleteProduct(id);
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to delete product");
    }
  },
);

const initialState = {
  items: [],
  selectedProduct: null,
  loading: false,
  error: null,
  filters: {
    category: "all", // 'all', 'men', 'women', 'kids', 'accessories'
    subCategory: "all",
    searchQuery: "",
    priceRange: [0, 5000],
    selectedSizes: [],
    selectedColors: [],
    minRating: 0,
    inStockOnly: false,
    sortBy: "featured", // 'featured', 'price-low', 'price-high', 'rating', 'newest'
  },
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.filters.category = action.payload;
      state.filters.subCategory = "all";
    },
    setSubCategory: (state, action) => {
      state.filters.subCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    setPriceRange: (state, action) => {
      state.filters.priceRange = action.payload;
    },
    toggleSizeFilter: (state, action) => {
      const size = action.payload;
      if (state.filters.selectedSizes.includes(size)) {
        state.filters.selectedSizes = state.filters.selectedSizes.filter(
          (s) => s !== size,
        );
      } else {
        state.filters.selectedSizes.push(size);
      }
    },
    toggleColorFilter: (state, action) => {
      const color = action.payload;
      if (state.filters.selectedColors.includes(color)) {
        state.filters.selectedColors = state.filters.selectedColors.filter(
          (c) => c !== color,
        );
      } else {
        state.filters.selectedColors.push(color);
      }
    },
    setMinRating: (state, action) => {
      state.filters.minRating = action.payload;
    },
    setInStockOnly: (state, action) => {
      state.filters.inStockOnly = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.filters = {
        ...initialState.filters,
        category: state.filters.category, // retain current top category if resetting
      };
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Fetch
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add (CRUD)
    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
    });

    // Update (CRUD)
    builder.addCase(updateProduct.fulfilled, (state, action) => {
      const index = state.items.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...action.payload };
      }
      if (state.selectedProduct?.id === action.payload.id) {
        state.selectedProduct = { ...state.selectedProduct, ...action.payload };
      }
    });

    // Delete (CRUD)
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    });
  },
});

export const {
  setCategory,
  setSubCategory,
  setSearchQuery,
  setPriceRange,
  toggleSizeFilter,
  toggleColorFilter,
  setMinRating,
  setInStockOnly,
  setSortBy,
  resetFilters,
  setSelectedProduct,
} = productsSlice.actions;

export default productsSlice.reducer;
