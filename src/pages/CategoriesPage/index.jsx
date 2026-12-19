import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import CatalogState from '../../components/CatalogState'
import s from './CategoriesPage.module.css'

export default function CategoriesPage() {
  const categories = useSelector(state => state.catalog.categories)
  return (
    <div className="container catalog">
      <h1 className={s.title}>Categories</h1>
      <CatalogState><CategoryList categories={categories} /></CatalogState>
    </div>
  )
}
