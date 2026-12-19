import test from 'node:test'
import assert from 'node:assert/strict'
import { filterProducts, price, discountPercent, money } from '../src/utils/products.js'
import { cartSummary } from '../src/utils/cart.js'
import { fetchCatalog, sendOrder, sendDiscount, imageUrl } from '../src/api/shop.js'

const products = [
  { id: 1, title: 'B', price: 20, discont_price: 15 },
  { id: 2, title: 'A', price: 16, discont_price: null },
  { id: 3, title: 'C', price: 4.99 }
]
const options = { from: '', to: '', discounted: false, sort: '' }

test('Sale and regular prices', () => {
  assert.equal(price(products[1]), 16)
  assert.equal(discountPercent(products[0]), 25)
  assert.equal(money(15), '$15')
  assert.equal(money(4.99, true), '$4,99')
})

test('Filters use the current price with inclusive limits', () => {
  assert.deepEqual(filterProducts(products, { ...options, from: '15', to: '15' }), [products[0]])
  assert.deepEqual(filterProducts(products, { ...options, discounted: true }), [products[0]])
  assert.deepEqual(filterProducts(products, { ...options, to: '0' }), [])
})

test('Sorting leaves the source array intact', () => {
  const ids = sort => filterProducts(products, { ...options, sort }).map(p => p.id)
  assert.deepEqual(ids('asc'), [3, 1, 2])
  assert.deepEqual(ids('desc'), [2, 1, 3])
  assert.deepEqual(ids('name'), [2, 1, 3])
  assert.deepEqual(ids(''), [1, 2, 3])
})

test('Totals use quantities, exclude missing items and preserve cents', () => {
  const cart = cartSummary(products, { 1: 2, 3: 3, 99: 1 })
  assert.equal(cart.total, 44.97)
  assert.equal(cart.count, 5)
  assert.equal(cartSummary(products, {}).total, 0)
})

test('API paths, JSON submission and failed response', async t => {
  const calls = []
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    calls.push([url, opts.method || 'GET', opts.body])
    return Response.json(url.endsWith('/all') ? [] : { success: true })
  })
  assert.equal(imageUrl('/images/example.jpg'), '/api/images/example.jpg')
  await fetchCatalog()
  await sendDiscount({ name: 'Test' })
  await sendOrder({ total: 14 })
  assert.deepEqual(calls, [
    ['/api/products/all', 'GET', undefined],
    ['/api/categories/all', 'GET', undefined],
    ['/api/sale/send', 'POST', '{"name":"Test"}'],
    ['/api/order/send', 'POST', '{"total":14}']
  ])
  globalThis.fetch.mock.mockImplementation(async () => new Response(null, { status: 500 }))
  await assert.rejects(sendOrder({}), /500/)
})

test('Figma uses distinct category photo crops and a curated sale order', async () => {
  const { featuredOffers, photo } = await import('../src/utils/catalog.js')
  const rows = [1, 2, 3, 8, 9, 10, 11].map(id => ({
    id, image: '/garden/products/' + id + '.jpg', price: 100, discont_price: 50
  }))
  assert.deepEqual(featuredOffers(rows).map(row => row.id), [9, 10, 11, 1])
  const category = { id: 2, image: '/garden/categories/2.jpg' }
  assert.equal(photo(category, 'home'), '/garden/home/2.jpg')
  assert.equal(photo(category, 'categories'), category.image)
  assert.equal(photo(rows[0], 'details'), '/garden/details/1.jpg')
  assert.equal(photo(rows[1], 'cart'), '/garden/cart/2.jpg')
  assert.equal(photo({ id: 1, image: '/category_img/1.jpeg' }, 'home'), '/category_img/1.jpeg')
})

test('All 24 exported files are included in the catalog', async () => {
  const { existsSync } = await import('node:fs')
  const files = { categories: [1,2,3,4,5], home: [1,2,3,4], products: [1,2,3,4,5,6,7,8,9,10,11], details: [1], cart: [1,2,5] }
  for (const [folder, ids] of Object.entries(files)) {
    for (const id of ids) {
      const url = new URL('../catalog/public/garden/' + folder + '/' + id + '.jpg', import.meta.url)
      assert.ok(existsSync(url), url.pathname)
    }
  }
})
