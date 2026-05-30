import { createSlice } from '@reduxjs/toolkit'

const loadUser = () => {
  try {
    const user = localStorage.getItem('shoplux_user')
    return user ? JSON.parse(user) : null
  } catch { return null }
}

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: loadUser(),
    isAuthenticated: !!loadUser(),
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => { state.loading = true; state.error = null },
    loginSuccess: (state, action) => {
      state.loading = false
      state.user = action.payload
      state.isAuthenticated = true
      localStorage.setItem('shoplux_user', JSON.stringify(action.payload))
    },
    loginFailure: (state, action) => { state.loading = false; state.error = action.payload },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('shoplux_user')
    },
    signup: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      localStorage.setItem('shoplux_user', JSON.stringify(action.payload))
    },
    clearError: (state) => { state.error = null },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, signup, clearError } = authSlice.actions
export default authSlice.reducer
