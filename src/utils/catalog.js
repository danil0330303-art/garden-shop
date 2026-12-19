import { hasDiscount, discountPercent } from './products.js'

export function isDesignPhoto(item) {
  return item.image?.startsWith('/garden/')
}

// Use the separate crops supplied for the same object on different Figma screens.
export function photo(item, placement) {
  if (!isDesignPhoto(item)) return item.image
  const id = item.id
  if (placement === 'home' && id <= 4) return '/garden/home/' + id + '.jpg'
  if (placement === 'details' && id === 1) return '/garden/details/1.jpg'
  if (placement === 'cart' && [1, 2, 5].includes(id)) return '/garden/cart/' + id + '.jpg'
  if (placement === 'details' && id === 2) return '/garden/cart/2.jpg'
  return item.image
}

export function featuredOffers(products) {
  const sale = products.filter(hasDiscount)
  if (sale.some(isDesignPhoto)) {
    const byId = new Map(sale.map(item => [item.id, item]))
    return [9, 10, 11, 1].map(id => byId.get(id)).filter(Boolean)
  }
  return sale.sort((a, b) => discountPercent(b) - discountPercent(a)).slice(0, 4)
}
