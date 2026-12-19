import { Link } from 'react-router-dom'
import { imageUrl } from '../../api/shop'
import { photo } from '../../utils/catalog'
import s from './CategoryList.module.css'

export default function CategoryList({ categories, featured }) {
  if (!categories.length) return <p>No categories available.</p>
  return (
    <div className={s.grid + (featured ? ' ' + s.featured : '')}>
      {categories.map(category => (
        <Link key={category.id} to={'/categories/' + category.id}>
          <img src={imageUrl(photo(category, featured ? 'home' : 'categories'))} alt="" />
          {category.title}
        </Link>
      ))}
    </div>
  )
}
