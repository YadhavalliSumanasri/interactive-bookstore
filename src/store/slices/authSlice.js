import { createSlice } from '@reduxjs/toolkit';

const AUTH_STORAGE_KEY = 'athenaeum_auth_user_v1';
const USERS_DB_KEY = 'athenaeum_registered_users_v1';

const defaultDemoUser = {
  id: 'usr-1',
  name: 'Jane Austen',
  email: 'jane@example.com',
  password: 'password123',
  memberSince: '2023-08-15',
};

const getInitialUser = () => {
  try {
    const serialized = localStorage.getItem(AUTH_STORAGE_KEY);
    if (serialized) return JSON.parse(serialized);
    // Initialize default demo user session for instant accessibility
    const demo = {
      id: defaultDemoUser.id,
      name: defaultDemoUser.name,
      email: defaultDemoUser.email,
      memberSince: defaultDemoUser.memberSince,
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demo));
    return demo;
  } catch (err) {
    return null;
  }
};

const getRegisteredUsers = () => {
  try {
    const serialized = localStorage.getItem(USERS_DB_KEY);
    if (serialized) return JSON.parse(serialized);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify([defaultDemoUser]));
    return [defaultDemoUser];
  } catch (err) {
    return [defaultDemoUser];
  }
};

const initialState = {
  user: getInitialUser(),
  isAuthenticated: !!getInitialUser(),
  registeredUsers: getRegisteredUsers(),
  authError: null,
  isLoading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.authError = null;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.isAuthenticated = true;
      state.authError = null;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(action.payload));
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.authError = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.authError = null;
      localStorage.removeItem(AUTH_STORAGE_KEY);
    },
    registerUser: (state, action) => {
      const newUser = {
        id: `usr-${Date.now()}`,
        name: action.payload.name,
        email: action.payload.email.toLowerCase(),
        password: action.payload.password,
        memberSince: new Date().toISOString().split('T')[0],
      };
      state.registeredUsers.push(newUser);
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(state.registeredUsers));

      // Auto login newly registered user
      state.user = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        memberSince: newUser.memberSince,
      };
      state.isAuthenticated = true;
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state.user));
    },
    clearAuthError: (state) => {
      state.authError = null;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  registerUser,
  clearAuthError,
} = authSlice.actions;

export const selectAuthUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthError = (state) => state.auth.authError;
export const selectAuthLoading = (state) => state.auth.isLoading;

export default authSlice.reducer;
