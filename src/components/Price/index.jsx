import { discountPercent, money, price, hasDiscount } from '../../utils/products'
import { isDesignPhoto, photo } from '../../utils/catalog'
import s from './Price.module.css'

export default function Price({ product, quantity = 1, large = false }) {
  return (
    <div className={s.prices + (large ? ' ' + s.large : '')}>
      <strong>{money(price(product) * quantity)}</strong>
      {hasDiscount(product) && (
        <>
          <del>{money(product.price * quantity)}</del>
          {large && (!isDesignPhoto(product) || photo(product, 'details') !== product.image) &&
            <span>-{discountPercent(product)}%</span>}
        </>
      )}
    </div>
  )
}
