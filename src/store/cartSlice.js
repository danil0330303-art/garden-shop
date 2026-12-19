import { createSlice, createSelector } from '@reduxjs/toolkit'
import { cartSummary, maxQuantity, readCart } from '../utils/cart'

const cartSlice = createSlice({
  name: 'cart',
  initialState: readCart(),
  reducers: {
    addItem(state, { payload: { id, quantity = 1 } }) {
      state[id] = Math.min(maxQuantity, (state[id] || 0) + quantity)
    },
    setQuantity(state, { payload: { id, quantity } }) {
      if (quantity > 0 && quantity <= maxQuantity) state[id] = quantity
    },
    removeItem(state, { payload }) {
      delete state[payload]
    },
    clearCart: () => ({})
  }
})

export const selectSummary = createSelector(
  [state => state.catalog.products, state => state.cart],
  cartSummary
)
export const { addItem, setQuantity, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer
