import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { imageUrl } from '../../api/shop'
import { photo } from '../../utils/catalog'
import CatalogState from '../../components/CatalogState'
import Price from '../../components/Price'
import AddButton from '../../components/AddButton'
import QuantityControl from '../../components/QuantityControl'
import NotFoundPage from '../NotFoundPage'
import s from './ProductPage.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)
  const { products, status } = useSelector(state => state.catalog)
  const product = products.find(item => String(item.id) === id)
  if (status !== 'ready') return <div className="container catalog"><CatalogState /></div>
  if (!product) return <NotFoundPage />
  return (
    <article className={'container catalog ' + s.product}>
      <img src={imageUrl(photo(product, 'details'))} alt={product.title} />
      <div className={s.details}>
        <h1>{product.title}</h1>
        <Price product={product} large />
        <div className={s.controls}>
          <QuantityControl value={quantity} onChange={setQuantity} />
          <AddButton id={product.id} quantity={quantity} />
        </div>
        <section>
          <h2>Description</h2>
          <p>{product.description}</p>
        </section>
      </div>
    </article>
  )
}
