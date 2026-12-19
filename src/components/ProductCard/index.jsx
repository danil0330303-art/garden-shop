import { Link } from 'react-router-dom'
import { imageUrl } from '../../api/shop'
import { isDesignPhoto } from '../../utils/catalog'
import { hasDiscount, discountPercent } from '../../utils/products'
import Price from '../Price'
import AddButton from '../AddButton'
import s from './ProductCard.module.css'

export default function ProductCard({ product }) {
  return (
    <article className={s.card}>
      <Link to={'/products/' + product.id}>
        <img src={imageUrl(product.image)} loading="lazy" alt="" />
        {hasDiscount(product) && !isDesignPhoto(product) &&
          <span className={s.badge}>-{discountPercent(product)}%</span>}
        <div className={s.info}>
          <h3 title={product.title}>{product.title}</h3>
          <Price product={product} />
        </div>
      </Link>
      <div className={s.action}><AddButton id={product.id} /></div>
    </article>
  )
}
