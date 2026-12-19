import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItem } from '../../store/cartSlice'
import s from './AddButton.module.css'

export default function AddButton({ id, quantity = 1 }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  function add() {
    dispatch(addItem({ id, quantity }))
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1300)
  }
  return (
    <button className={'button ' + s.add} onClick={add} aria-live="polite" disabled={added}>
      {added ? 'Added' : 'Add to cart'}
    </button>
  )
}
