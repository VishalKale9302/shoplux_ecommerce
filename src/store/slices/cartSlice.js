import { createSlice } from '@reduxjs/toolkit'

const loadCart = () => {
  try { return JSON.parse(localStorage.getItem('shoplux_cart') || '[]') } catch { return [] }
}

const saveCart = (items) => localStorage.setItem('shoplux_cart', JSON.stringify(items))

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: loadCart() },
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
      saveCart(state.items)
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload)
      saveCart(state.items)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find(i => i.id === id)
      if (item) {
        if (quantity <= 0) state.items = state.items.filter(i => i.id !== id)
        else item.quantity = quantity
      }
      saveCart(state.items)
    },
    clearCart: (state) => {
      state.items = []
      localStorage.removeItem('shoplux_cart')
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
