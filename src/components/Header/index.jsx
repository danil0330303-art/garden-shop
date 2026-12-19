import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectSummary } from '../../store/cartSlice'
import logo from '../../assets/logo.png'
import bag from '../../assets/cart.svg'
import s from './Header.module.css'

const links = [['/', 'Main Page'], ['/categories', 'Categories'], ['/products', 'All products'], ['/sales', 'All sales']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { count } = useSelector(selectSummary)
  return (
    <header className={s.header} onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false)
    }}>
      <div className={'container ' + s.inner}>
        <Link to="/" onClick={() => setOpen(false)}><img className={s.logo} src={logo} alt="Garden Shop home" /></Link>
        <nav className={open ? s.visible : ''} id="navigation" aria-label="Main">
          {links.map(([url, label]) => (
            <Link key={url} to={url} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <Link to="/cart" className={s.bag} onClick={() => setOpen(false)} aria-label={'Cart, ' + count + ' items'}>
          <img src={bag} alt="" />
          {count > 0 && <span>{count}</span>}
        </Link>
        <button className={s.toggle} aria-label="Menu" aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
      </div>
    </header>
  )
}
