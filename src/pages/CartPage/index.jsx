import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { sendOrder } from '../../api/shop'
import { clearCart, selectSummary } from '../../store/cartSlice'
import { money } from '../../utils/products'
import CatalogState from '../../components/CatalogState'
import CartItem from '../../components/CartItem'
import ContactForm from '../../components/ContactForm'
import OrderDialog from '../../components/OrderDialog'
import SectionHeading from '../../components/SectionHeading'
import s from './CartPage.module.css'

export default function CartPage() {
  const cart = useSelector(selectSummary)
  const [confirmed, setConfirmed] = useState(null)
  const [sending, setSending] = useState(false)
  const dispatch = useDispatch()
  const { items, count, total } = confirmed || cart

  async function checkout(contact) {
    setSending(true)
    try {
      await sendOrder({
        ...contact,
        products: items.map(({ product, quantity }) => ({ ...product, quantity })),
        total
      })
      setConfirmed(cart)
      dispatch(clearCart())
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={'container ' + s.page}>
      <SectionHeading main title="Shopping cart" to="/products" label="Back to the store" />
      <CatalogState>
        {count === 0 ? (
          <div className={s.empty}>
            <p>Looks like you have no items in your basket currently.</p>
            <Link to="/products" className="button">Continue Shopping</Link>
          </div>
        ) : (
          <div className={s.layout}>
            <div className={s.list}>
              {items.map(item => <CartItem key={item.product.id} {...item} locked={sending || !!confirmed} />)}
            </div>
            <aside className={s.order}>
              <h2>Order details</h2>
              <p>{count} {count === 1 ? 'item' : 'items'}</p>
              <p className={s.total}>Total <strong>{money(total, true)}</strong></p>
              <ContactForm onSend={checkout} />
            </aside>
          </div>
        )}
      </CatalogState>
      {confirmed && <OrderDialog onDismiss={() => setConfirmed(null)} />}
    </div>
  )
}
