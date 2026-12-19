import { price } from './products.js'

export const maxQuantity = 999

export function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('garden-cart-figma-v2') || '{}')
    return Object.fromEntries(Object.entries(saved).filter(([id, count]) =>
      /^\d+$/.test(id) && Number.isInteger(count) && count > 0 && count <= maxQuantity
    ))
  } catch {
    return {}
  }
}

export function cartSummary(products, quantities) {
  const items = []
  let count = 0
  let cents = 0
  for (const product of products) {
    const quantity = quantities[product.id]
    if (!quantity) continue
    items.push({ product, quantity })
    count += quantity
    cents += Math.round(price(product) * 100) * quantity
  }
  return { items, count, total: cents / 100 }
}
