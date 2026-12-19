import ProductCard from '../ProductCard'
import s from './ProductList.module.css'

export default function ProductList({ products }) {
  if (!products.length) return <p role="status">No products found.</p>
  return (
    <div className={s.grid}>
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}
