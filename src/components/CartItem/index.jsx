import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { imageUrl } from '../../api/shop'
import { photo } from '../../utils/catalog'
import { removeItem, setQuantity } from '../../store/cartSlice'
import Price from '../Price'
import QuantityControl from '../QuantityControl'
import s from './CartItem.module.css'

export default function CartItem({ product, quantity, locked }) {
  const dispatch = useDispatch()
  const url = '/products/' + product.id
  return (
    <article className={s.item}>
      <Link to={url} aria-label={product.title}><img src={imageUrl(photo(product, 'cart'))} alt="" /></Link>
      <div className={s.content}>
        <div className={s.row}>
          <Link to={url}>{product.title}</Link>
          <button disabled={locked} aria-label={'Remove ' + product.title}
            onClick={() => dispatch(removeItem(product.id))}>×</button>
        </div>
        <div className={s.details}>
          <QuantityControl value={quantity} disabled={locked}
            onChange={value => dispatch(setQuantity({ id: product.id, quantity: value }))} />
          <Price product={product} quantity={quantity} />
        </div>
      </div>
    </article>
  )
}
