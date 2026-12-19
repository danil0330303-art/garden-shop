export function hasDiscount(product) {
  const sale = product.discont_price
  return sale != null && sale !== '' && Number(sale) > 0 && Number(sale) < Number(product.price)
}

export function price(product) {
  return Number(hasDiscount(product) ? product.discont_price : product.price)
}

export function discountPercent(product) {
  return hasDiscount(product) ? Math.round((1 - price(product) / product.price) * 100) : 0
}

export function money(value, total = false) {
  const fixed = Number(value).toFixed(2)
  return '$' + (total ? fixed.replace('.', ',') : fixed.replace(/\.00$/, ''))
}

export function filterProducts(products, { from, to, discounted, sort }) {
  const list = products.filter(product =>
    (!discounted || hasDiscount(product)) &&
    (from === '' || price(product) >= Number(from)) &&
    (to === '' || price(product) <= Number(to))
  )
  if (sort === 'asc') list.sort((a, b) => price(a) - price(b))
  if (sort === 'desc') list.sort((a, b) => price(b) - price(a))
  if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title))
  if (sort === 'new') list.sort((a, b) => b.id - a.id)
  return list
}
