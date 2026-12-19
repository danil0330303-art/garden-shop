import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import CategoryList from '../../components/CategoryList'
import ProductList from '../../components/ProductList'
import SectionHeading from '../../components/SectionHeading'
import CatalogState from '../../components/CatalogState'
import ContactForm from '../../components/ContactForm'
import { featuredOffers } from '../../utils/catalog'
import { sendDiscount } from '../../api/shop'
import s from './HomePage.module.css'

export default function HomePage() {
  const { products, categories } = useSelector(state => state.catalog)
  const offers = featuredOffers(products)
  return (
    <>
      <section className={s.hero}>
        <div className="container">
          <h1>Amazing Discounts<br />on Garden Products!</h1>
          <Link className="button" to="/sales">Check out</Link>
        </div>
      </section>
      <div className={'container ' + s.sections}>
        <section>
          <SectionHeading title="Categories" label="All categories" to="/categories" />
          <CatalogState><CategoryList categories={categories.slice(0, 4)} featured /></CatalogState>
        </section>
        <section className={s.discount}>
          <h2>5% off on the first order</h2>
          <div className={s.form}><ContactForm discount onSend={sendDiscount} /></div>
        </section>
        <section>
          <SectionHeading title="Sale" label="All sales" to="/sales" />
          <CatalogState><ProductList products={offers} /></CatalogState>
        </section>
      </div>
    </>
  )
}
