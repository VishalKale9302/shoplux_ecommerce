import { createSlice } from '@reduxjs/toolkit'

const loadWishlist = () => {
  try { return JSON.parse(localStorage.getItem('shoplux_wishlist') || '[]') } catch { return [] }
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: loadWishlist() },
  reducers: {
    toggleWishlist: (state, action) => {
      const idx = state.items.findIndex(i => i.id === action.payload.id)
      if (idx >= 0) state.items.splice(idx, 1)
      else state.items.push(action.payload)
      localStorage.setItem('shoplux_wishlist', JSON.stringify(state.items))
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
      localStorage.setItem('shoplux_wishlist', JSON.stringify(state.items))
    },
    clearWishlist: (state) => {
      state.items = []
      localStorage.removeItem('shoplux_wishlist')
    },
  },
})

export const { toggleWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
