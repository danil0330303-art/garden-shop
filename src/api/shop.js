async function request(path, data) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch('/api' + path, {
      signal: controller.signal,
      ...(data && {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
    })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const result = await response.text()
    if (!result) return null
    if (data && !response.headers.get('content-type')?.includes('json')) return result
    const parsed = JSON.parse(result)
    if (parsed?.status === 'ERR' || parsed?.success === false) throw new Error('Request rejected')
    return parsed
  } finally {
    clearTimeout(timer)
  }
}

export function imageUrl(path) {
  if (/^https?:\/\//i.test(path)) return path
  return '/api/' + String(path).replace(/^\/+/, '')
}

export async function fetchCatalog() {
  const [products, categories] = await Promise.all([
    request('/products/all'), request('/categories/all')
  ])
  if (!Array.isArray(products) || !Array.isArray(categories)) {
    throw new Error('Unexpected catalog format')
  }
  const byId = (a, b) => a.id - b.id
  return { products: products.sort(byId), categories: categories.sort(byId) }
}

export const sendDiscount = contact => request('/sale/send', contact)
export const sendOrder = order => request('/order/send', order)
