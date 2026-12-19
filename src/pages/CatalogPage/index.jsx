import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CatalogState from '../../components/CatalogState'
import ProductList from '../../components/ProductList'
import ProductFilters from '../../components/ProductFilters'
import { filterProducts } from '../../utils/products'
import NotFoundPage from '../NotFoundPage'
import s from './CatalogPage.module.css'

export default function CatalogPage({ sales = false }) {
  const { id } = useParams()
  const { status, categories, products } = useSelector(state => state.catalog)
  const [filters, setFilters] = useState({ from: '', to: '', discounted: sales, sort: '' })
  const category = categories.find(item => String(item.id) === id)
  if (status === 'ready' && id && !category) return <NotFoundPage />

  const title = category?.title ?? (sales ? 'Discounted items' : 'All products')
  const selection = id ? products.filter(item => String(item.categoryId) === id) : products
  const invalid = filters.from !== '' && filters.to !== '' && Number(filters.from) > Number(filters.to)
  return (
    <div className="container catalog">
      <CatalogState>
        <h1 className={s.title}>{title}</h1>
        <ProductFilters sales={sales} filters={filters} onChange={setFilters} />
        {invalid
          ? <p role="alert">Minimum price cannot exceed maximum price.</p>
          : <ProductList products={filterProducts(selection, filters)} />}
      </CatalogState>
    </div>
  )
}
