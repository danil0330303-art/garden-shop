import { configureStore } from '@reduxjs/toolkit'
import cart from './cartSlice'
import catalog from './catalogSlice'

export const store = configureStore({ reducer: { cart, catalog } })

let previous = store.getState().cart
store.subscribe(() => {
  const current = store.getState().cart
  if (previous === current) return
  previous = current
  try {
    localStorage.setItem('garden-cart-figma-v2', JSON.stringify(current))
  } catch {
    // When storage is unavailable the in-memory cart still works.
  }
})
