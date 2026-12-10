import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// Load user from localStorage if saved
const getStoredUser = () => {
  try {
    const saved = localStorage.getItem('fashionbridge_user');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const users = await api.getUsers();
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!user) {
        return rejectWithValue('Invalid email or password.');
      }

      // Safe user profile without password in memory/storage
      const safeUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role || 'user',
        address: user.address || {}
      };

      localStorage.setItem('fashionbridge_user', JSON.stringify(safeUser));
      return safeUser;
    } catch (err) {
      return rejectWithValue(err.message || 'Login failed.');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const users = await api.getUsers();
      const existing = users.find(
        (u) => u.email.toLowerCase() === userData.email.toLowerCase()
      );

      if (existing) {
        return rejectWithValue('An account with this email address already exists.');
      }

      const created = await api.registerUser(userData);
      const safeUser = {
        id: created.id,
        name: created.name,
        email: created.email,
        phone: created.phone || '',
        role: created.role || 'user',
        address: created.address || {}
      };

      localStorage.setItem('fashionbridge_user', JSON.stringify(safeUser));
      return safeUser;
    } catch (err) {
      return rejectWithValue(err.message || 'Registration failed.');
    }
  }
);

const initialState = {
  user: getStoredUser(),
  isAuthenticated: !!getStoredUser(),
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      localStorage.removeItem('fashionbridge_user');
    },
    clearAuthError: (state) => {
      state.error = null;
    },
    updateUserProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        localStorage.setItem('fashionbridge_user', JSON.stringify(state.user));
      }
    }
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Login failed';
    });

    // Register
    builder.addCase(registerUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(registerUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
      state.error = null;
    });
    builder.addCase(registerUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Registration failed';
    });
  }
});

export const { logout, clearAuthError, updateUserProfile } = authSlice.actions;
export default authSlice.reducer;
