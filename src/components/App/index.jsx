import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from '../Header'
import Footer from '../Footer'
import HomePage from '../../pages/HomePage'
import CategoriesPage from '../../pages/CategoriesPage'
import CatalogPage from '../../pages/CatalogPage'
import ProductPage from '../../pages/ProductPage'
import CartPage from '../../pages/CartPage'
import NotFoundPage from '../../pages/NotFoundPage'
import s from './App.module.css'

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
      <Header />
      <main className={s.main}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:id" element={<CatalogPage key={pathname} />} />
          <Route path="/products" element={<CatalogPage key="all" />} />
          <Route path="/sales" element={<CatalogPage key="sales" sales />} />
          <Route path="/products/:id" element={<ProductPage key={pathname} />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
