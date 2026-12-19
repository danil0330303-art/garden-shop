import { useDispatch, useSelector } from 'react-redux'
import { loadCatalog } from '../../store/catalogSlice'
import s from './CatalogState.module.css'

export default function CatalogState({ children }) {
  const status = useSelector(state => state.catalog.status)
  const dispatch = useDispatch()
  if (status === 'ready') return children
  return (
    <div className={s.status} role="status">
      {status === 'error' ? (
        <>
          <p>Could not load the catalog. Check the connection to the shop server.</p>
          <button className="button" onClick={() => dispatch(loadCatalog())}>Try again</button>
        </>
      ) : 'Loading catalog…'}
    </div>
  )
}
